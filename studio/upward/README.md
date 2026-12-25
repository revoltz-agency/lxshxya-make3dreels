# Rain Fell Upward

Original fictional short for Lakshya Gupta (@lxshxya). 40 seconds, 30 fps, 1080 × 1920. No visible logo. The town, characters, music, sound effects, weather and clock are generated locally. Voice is Kokoro am_fenrir. Inter is used for captions.

This is a custom Three.js scene, separate from the dashboard preset editor. Run in studio/upward from PowerShell using the installed workspace dependencies.

    ../../.venv/Scripts/python.exe audio.py
    ../../.venv/Scripts/python.exe build.py --preview
    ../../.venv/Scripts/python.exe build.py

The movie is written to ../renders/Rain-Fell-Upward.mp4. Back up that file before replacing it. The narration script is in audio.py. Remove the corresponding line number WAV cache before changing a line or voice. The cached timing-enabled Kokoro model is in ../data/timed.onnx. If absent, use Preview voice on a Studio project once to regenerate it.

Edit reel.ts for models, scene.part for camera, motion, timing and caption strings, and finish.part for the final overlay. The build joins these into main.ts, bundles locally and renders through Chrome. Run the preview to review 20 storyboard frames. The 0–2 second hook is deliberately faster than the body. The clock reveal starts on frame 900. At frame 1110, the bell hits and the rain stops in world space while the camera keeps moving.
