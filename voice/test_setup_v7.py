import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from voice import setup_v7 as setup

class SetupTests(unittest.TestCase):
    def test_pin_only_expected_dependency_and_is_idempotent(self):
        with tempfile.TemporaryDirectory() as tmp:
            path=Path(tmp)/"pyproject.toml"
            path.write_text("upstream Perth.git@master\nother=unchanged\n")
            setup.pin_perth(path)
            expected=f"upstream Perth.git@{setup.PERTH_REVISION}\nother=unchanged\n"
            self.assertEqual(path.read_text(),expected)
            setup.pin_perth(path)
            self.assertEqual(path.read_text(),expected)
            path.write_text("unexpected")
            with self.assertRaises(ValueError): setup.pin_perth(path)
            self.assertEqual(path.read_text(),"unexpected")

    def test_download_is_pinned_and_requires_every_file(self):
        import types
        import sys
        calls=[]
        def fake_download(**kwargs):
            calls.append(kwargs)
            for name in kwargs["allow_patterns"]:
                (kwargs["local_dir"]/name).write_bytes(b"test")
        with tempfile.TemporaryDirectory() as tmp:
            directory=Path(tmp)
            module=types.SimpleNamespace(snapshot_download=fake_download)
            with patch.dict(sys.modules,{"huggingface_hub":module}):
                setup.download_nano(directory)
            self.assertEqual(calls[0]["revision"],setup.NANO_REVISION)
            self.assertEqual(calls[0]["repo_id"],"ResembleAI/chatterbox-nano")
        with tempfile.TemporaryDirectory() as tmp:
            module=types.SimpleNamespace(snapshot_download=lambda **kwargs: None)
            with patch.dict(sys.modules,{"huggingface_hub":module}):
                with self.assertRaisesRegex(ValueError,"incomplete"):
                    setup.download_nano(Path(tmp))

if __name__=="__main__": unittest.main()
