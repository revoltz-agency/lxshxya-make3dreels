import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from studio import sound
from voice import qwen_tts as q


class VoiceTests(unittest.TestCase):
    def test_default(self):
        with patch.dict(os.environ, {}, clear=True), patch.object(sound, "_synth") as mix:
            sound.synth({}, print)
            mix.assert_called_once_with({}, print)

    def test_roles(self):
        self.assertEqual([q.emotion(i, 4) for i in range(4)],
                         ["excited", "calm", "calm", "confident"])

    def test_failure_and_timeout(self):
        project = dict(speed=1., scenes=[dict(text="Hello")])
        for error in (subprocess.TimeoutExpired("worker", 1), RuntimeError()):
            with patch.dict(os.environ, VOICE_ENGINE="qwen"), patch.object(
                q, "takes", side_effect=error
            ), patch.object(sound, "_synth") as mix:
                sound.synth(project, print)
                mix.assert_called_once_with(project, print)

    def test_cache(self):
        def worker(command, **options):
            lines, timed = json.loads(options["input"])
            for key in lines:
                path = Path(command[-1]) / (key + ".wav")
                path.touch()
                if timed:
                    path.with_suffix(".json").write_text("{}")

        with tempfile.TemporaryDirectory() as tmp, patch.object(q, "ROOT", Path(tmp)), patch.object(
            subprocess, "run", side_effect=worker
        ) as run:
            first = q.synthesize("Hello")
            self.assertEqual(first, q.synthesize("Hello"))
            self.assertNotEqual(first, q.synthesize("Hello", "excited"))
            self.assertNotEqual(first, q.synthesize("Hello", speed=1.1))
            self.assertNotEqual(first, q.takes([("Hello", "calm", 1.)])[0][0])
            self.assertEqual(run.call_count, 4)

    def test_studio_mix_preserves_word_times(self):
        import sys
        import numpy as np
        import soundfile as sf
        from studio import reel_gate

        project = dict(speed=1., voice="am_michael", music=False, scenes=[dict(text="Hello")])
        timing = dict(words=[["Hello", 0., .8]], phones=[], approximate=True)
        with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ, VOICE_ENGINE="qwen"), patch.dict(
            sys.modules, reel_gate=reel_gate
        ):
            wav = Path(tmp) / "take.wav"
            sf.write(wav, .1 * np.sin(np.arange(48000) * .03), 48000)
            with patch.object(q, "takes", return_value=[(wav, timing)]):
                audio, timeline = sound.synth(project, print)
            self.assertEqual(timeline[0]["words"], timing["words"])
            self.assertEqual(len(audio), round(24000 * timeline[0]["duration"]))
            self.assertEqual(len(audio) % 800, 0)
