import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import os
import sys
import numpy as np
import soundfile as sf

from studio import sound, reel_gate
from voice import nano_tts as n


class NanoStudioTests(unittest.TestCase):
    def test_controls(self):
        self.assertEqual(n.controls({"text":"Hello"},1.),("Hello","neutral",1.))
        self.assertEqual(n.controls({"text":"Hello","nanoDelivery":"chuckle","nanoPace":1.25},1.2),
                         ("Hello","chuckle",1.4))
        for scene in ({"text":"[laugh] Hello"},{"text":"Hello","nanoDelivery":"bad"},
                      {"text":"Hello","nanoPace":True}):
            with self.assertRaises(ValueError): n.controls(scene,1.)

    def test_missing_and_config(self):
        self.assertFalse(n.available({}))
        with self.assertRaisesRegex(ValueError,"Nano is not installed"):
            n.configuration({})
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)
            env={"NANO_PYTHON":sys.executable,"NANO_MODEL":str(p)}
            self.assertFalse(n.available(env))
            for f in n.MODEL_FILES: (p/f).write_text("fixture")
            self.assertTrue(n.available(env))
            if os.name != "nt":
                link=p/"venv-python";link.symlink_to(sys.executable)
                env["NANO_PYTHON"]=str(link)
                self.assertEqual(n.configuration(env)[0],link)


    def test_cache_and_retake(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); model=root/"models";model.mkdir()
            for f in n.MODEL_FILES: (model/f).write_text("test")
            def worker(command,**opts):
                pending=json.loads(opts["input"])
                for key in pending:
                    (Path(command[-1])/(key+".wav")).write_bytes(b"test"*30)
            with patch.object(n,"ROOT",root), patch.dict(os.environ,{"NANO_PYTHON":sys.executable,"NANO_MODEL":str(model)}), patch.object(subprocess,"run",side_effect=worker) as run:
                first=n.takes([("Hello","neutral",1.)])
                self.assertEqual(first,n.takes([("Hello","neutral",1.)]))
                self.assertNotEqual(first,n.takes([("Hello","chuckle",1.)]))
                self.assertEqual(run.call_count,2)

    def test_render_keeps_controls_only_for_nano(self):
        # Check the handoff to synthesis without running full video rendering.
        import production
        plan=dict(prompt={},winner=dict(text="An odd wheel.",clauses=["An odd wheel."]))
        for engine in ("kokoro","nano"):
            project=dict(voiceEngine=engine, captions=True, speed=1.,voice="am_michael",music=False,
                         direction=dict(verified="An odd wheel.",ending="loop",twist=2),
                         scenes=[dict(text="An odd wheel.",actor="None",nanoDelivery="chuckle",nanoPace=.85),
                                 dict(text="It turns. The rope moves.",actor="None",nanoDelivery="laugh"),
                                 dict(text="It lifts.",actor="None")])
            def stop_at_synthesis(actual, report):
                if engine=="nano":
                    self.assertEqual(actual["scenes"][0]["nanoDelivery"],"chuckle")
                    self.assertEqual(actual["scenes"][1]["nanoDelivery"],"laugh")
                    self.assertEqual(actual["scenes"][2]["nanoDelivery"],"neutral")
                    self.assertEqual(actual["scenes"][0]["nanoPace"],.85)
                else:
                    self.assertTrue(all(set(s)=={"text"} for s in actual["scenes"]))
                raise RuntimeError("test stop")
            with patch.object(production,"prepare",return_value=plan), patch.object(production,"synth",side_effect=stop_at_synthesis):
                with self.assertRaisesRegex(RuntimeError,"test stop"):
                    production.direct(project,print,"test")

    def test_provider_error_never_silently_changes_voice(self):
        project=dict(voiceEngine="nano",voice="am_michael",speed=1.,scenes=[dict(text="Hello")],music=False)
        with patch.object(n,"takes",side_effect=ValueError("Nano could not generate audio")), patch.object(sound,"_synth") as synth:
            with self.assertRaisesRegex(ValueError,"Nano could not"):
                sound.synth(project,print)
            synth.assert_not_called()

    def test_preview_timing_and_cache(self):
        project=dict(voiceEngine="nano",voice="am_michael",speed=1.,scenes=[dict(text="Hello there",nanoDelivery="chuckle")],music=False)
        with tempfile.TemporaryDirectory() as tmp, patch.dict(sys.modules,reel_gate=reel_gate):
            wav=Path(tmp)/"take.wav"; sf.write(wav,.1*np.sin(np.arange(24000)*.03),24000)
            with patch.object(n,"takes",return_value=[wav]), patch.object(reel_gate,"recognize",return_value=[["Hello",.12,.42],["there",.5,.9]]) as align:
                audio,timeline=sound.synth(project,print)
                self.assertEqual([w[0] for w in timeline[0]["words"]],["Hello","there"])
                self.assertTrue(timeline[0]["approximate"])
                self.assertEqual(len(audio),round(timeline[0]["duration"]*24000))
                sound.synth(project,print)
                align.assert_called_once()

if __name__=="__main__":
    unittest.main()
