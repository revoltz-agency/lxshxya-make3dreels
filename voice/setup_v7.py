"""Small command-line helpers for Windows setup; no shell interpolation."""
import argparse
import importlib
import inspect
from pathlib import Path
import sys

CHATTERBOX_REVISION = "cc812d31d4a9b05452a1b906b086f5417a4cbd4a"
PERTH_REVISION = "ff1c8ac55a976971245cdd53c18d6131ca00d993"
NANO_REVISION = "71ccd1d0081b430592cea481f4307e764e07bc64"
NANO_FILES = ["ve.safetensors", "t3_nano_v1.safetensors", "s3gen_meanflow.safetensors",
              "conds.pt", "tokenizer_config.json", "vocab.json", "merges.txt",
              "added_tokens.json", "special_tokens_map.json", "t3_nano_v1.yaml"]


def pin_perth(path):
    original = path.read_text(encoding="utf-8")
    old = "Perth.git@master"
    pinned = "Perth.git@" + PERTH_REVISION
    if old not in original and pinned not in original:
        raise ValueError("Unexpected upstream dependency declaration. Setup did not modify it.")
    if old in original:
        path.write_text(original.replace(old, pinned), encoding="utf-8")


def check_standard():
    for name in ("numpy", "soundfile", "onnx", "kokoro_onnx", "faster_whisper", "cv2", "PIL", "playwright"):
        importlib.import_module(name)
    from kokoro_onnx import Kokoro
    if not hasattr(Kokoro, "create_timed"):
        raise ValueError("The existing Studio Kokoro package lacks timed narration.")


def check_nano():
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    if "nano" not in inspect.signature(ChatterboxTurboTTS.from_local).parameters:
        raise ValueError("Installed Chatterbox does not support Nano.")


def download_nano(directory):
    from huggingface_hub import snapshot_download
    snapshot_download(repo_id="ResembleAI/chatterbox-nano", revision=NANO_REVISION,
                      local_dir=directory, allow_patterns=NANO_FILES)
    if not all((directory/name).is_file() and (directory/name).stat().st_size>0 for name in NANO_FILES):
        raise ValueError("Nano download incomplete. Retry setup.")


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("command", choices=("standard","python-version","nano","pin-perth","download-nano",
                                      "whisper-check","whisper-download","configuration"))
    p.add_argument("path", nargs="?",type=Path)
    a=p.parse_args()
    if a.command=="standard":
        check_standard()
    elif a.command=="python-version":
        if sys.version_info[:2]!=(3,12):
            raise ValueError("Nano requires Python 3.12.")
    elif a.command=="nano":
        check_nano()
    elif a.command=="pin-perth":
        if a.path is None: p.error("pyproject.toml path required")
        pin_perth(a.path)
    elif a.command=="download-nano":
        if a.path is None: p.error("model directory required")
        download_nano(a.path)
    elif a.command in ("whisper-check","whisper-download"):
        from faster_whisper.utils import download_model
        download_model("small.en", local_files_only=a.command=="whisper-check")
    else:
        from nano_tts import configuration
        configuration()
    print(a.command + " OK")


if __name__=="__main__":
    main()
