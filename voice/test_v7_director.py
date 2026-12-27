import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from voice import v7_director as d

class DirectorTests(unittest.TestCase):
    def test_validation_and_separate_tags(self):
        p = {"lines": [{"text": "Hello.", "delivery": "chuckle", "speed": 1.1, "pause_ms": 200}]}
        self.assertEqual(d.validate(p, "nano")[0]["text"], "Hello.")
        with self.assertRaises(ValueError):
            d.validate(p, "kokoro")
        for invalid in [{"text": "x", "speed": 5}, {"text": "x", "pause_ms": True},
                        {"text": "[laugh] x"}, {"text": "x", "delivery": "unknown"}]:
            with self.assertRaises(ValueError):
                d.validate({"lines": [invalid]}, "nano")

    def test_render_has_the_exact_pause_and_original_text(self):
        import numpy as np
        import soundfile as sf
        doc = {"lines": [{"text": "Hello.", "delivery": "chuckle", "pause_ms": 300},
                         {"text": "Goodbye.", "speed": .9, "pause_ms": 0}]}
        heard = []
        def synth(text):
            heard.append(text)
            t = np.arange(24000, dtype=np.float32)
            return .1 * np.sin(t * .03), 24000
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            output = root / "take"
            with patch.object(d, "load_engine", return_value=synth):
                rows = d.render(doc, "nano", root, output)
                self.assertEqual(heard, ["[chuckle] Hello.", "Goodbye."])
                self.assertEqual(rows[0]["text"], "Hello.")
                self.assertAlmostEqual(rows[1]["start_seconds"]-rows[0]["end_seconds"], .3)
                self.assertTrue((output / "narration.wav").is_file())
                self.assertAlmostEqual(sf.info(output / "narration.wav").duration, rows[-1]["end_seconds"])
                self.assertEqual(json.loads((output / "lines.json").read_text())["lines"], rows)
                with self.assertRaises(FileExistsError):
                    d.render(doc, "nano", root, output)

if __name__ == "__main__":
    unittest.main()
