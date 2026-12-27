"""Script mode must not rewrite narration or bypass reviewed templates."""
import copy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import script_render as s


class ScriptTests(unittest.TestCase):
    def test_workflows_default_legacy(self):
        self.assertEqual(s.workflow({}), "directed")
        self.assertEqual(s.workflow({"renderWorkflow":"script"}), "script")
        with self.assertRaises(ValueError): s.workflow({"renderWorkflow":"unknown"})

    def test_locked_templates_and_captions(self):
        project = {"captions":True,"scenes":[{"text":"Keep this line."}]}
        self.assertEqual(s.validate_script(project),["Keep this line."])
        with self.assertRaisesRegex(ValueError,"250"):
            s.validate_script({"captions":True,"voiceEngine":"nano","scenes":[{"text":"a"*251}]})
        for key in ("mechanism","mechanism3d","mechanismOverlay"):
            with self.assertRaisesRegex(ValueError,"Directed"): 
                s.validate_script({"captions":True,"scenes":[{"text":"Keep this line.",key:True}]})
        with self.assertRaisesRegex(ValueError,"captions"): 
            s.validate_script({"captions":False,"scenes":[{"text":"Keep this line."}]})

    def test_preserves_exact_script_and_natural_timing(self):
        import numpy as np
        import sound
        import reel_gate
        project = {"captions":True,"voiceEngine":"nano","scenes":[
            {"text":"Keep this.","nanoDelivery":"neutral"},
            {"text":"And this too!","nanoDelivery":"chuckle"}]}
        original = copy.deepcopy(project)
        tracks = [
            {"duration":1.,"words":[["Keep",.1,.4],["this.",.4,.8]],"phones":[]},
            {"duration":1.5,"words":[["And",.1,.3],["this",.3,.8],["too!",.8,1.2]],"phones":[]}]
        audio = np.zeros(60000,dtype=np.float32)
        with tempfile.TemporaryDirectory() as folder:
            with patch.object(sound,"DATA",Path(folder)),patch.object(sound,"synth",return_value=(audio,tracks)) as call,patch.object(reel_gate,"master") as master:
                dest,timeline,plan=s.script_direct(project,print,"test")
                call.assert_called_once_with(project,print)
                master.assert_called_once()
                self.assertEqual(project,original)
                self.assertEqual(plan["lines"],["Keep this.","And this too!"])
                self.assertFalse(plan["appended_cta"])
                self.assertEqual(plan["cuts"],[0.,1.,2.5])
                self.assertEqual(len(timeline),2)
                self.assertEqual(timeline[-1]["captionCues"][-1]["label"],"too")
                self.assertEqual(dest.name,"test.wav")

    def test_rejects_mismatched_audio_timing(self):
        import numpy as np
        import sound
        p={"captions":True,"scenes":[{"text":"One"}]}
        tracks=[{"duration":2.,"words":[]}]
        with patch.object(sound,"synth",return_value=(np.zeros(24000),tracks)):
            with self.assertRaisesRegex(ValueError,"timing disagree"):
                s.script_direct(p,print,"test")

if __name__=="__main__":
    unittest.main()
