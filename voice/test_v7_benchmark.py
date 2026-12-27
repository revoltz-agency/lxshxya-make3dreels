import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import json

from voice import v7_benchmark as v


class BenchmarkTests(unittest.TestCase):
    def test_same_text_for_plain_comparison(self):
        for entry in v.SCRIPT:
            self.assertEqual(v.args_for("nano", entry, False), v.args_for("kokoro", entry, False))
        self.assertIn("[chuckle]", v.args_for("nano", v.SCRIPT[-1], True))
        self.assertNotIn("[chuckle]", v.args_for("kokoro", v.SCRIPT[-1], True))

    def test_normalize_and_reject_silence(self):
        import numpy as np
        self.assertAlmostEqual(float(np.max(np.abs(v.normalize_peak([.1, -.2])))), .8)
        for audio in ([], [0., 0.], [float("nan"), 1.]):
            with self.assertRaises(ValueError):
                v.normalize_peak(audio)

    def test_report_and_no_overwrite(self):
        import numpy as np
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            output = root / "test"
            model = lambda text: (np.array([0., .3, -.2] * 800, dtype=np.float32), 24000)
            with patch.object(v, "load_engine", return_value=model):
                report = v.run("nano", root, output, "am_michael")
                self.assertEqual(len(report["takes"]), 5)
                self.assertTrue(all((output / take["audio"]).is_file() for take in report["takes"]))
                self.assertEqual(json.loads((output / "report.json").read_text())["engine"], "nano")
                with self.assertRaises(FileExistsError):
                    v.run("nano", root, output, "am_michael")


if __name__ == "__main__":
    unittest.main()
