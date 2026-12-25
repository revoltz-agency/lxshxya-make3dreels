# Story Studio · V6

Double-click **Launch Studio.cmd** at the workspace root. The dashboard runs on http://127.0.0.1:7864 in the local browser. Keep the server console open while working. Use Ctrl+C there to stop it. A second launch opens the current server.

## Choosing a mode

Open **Projects → Open V6 demo · The July Snow** for the six-scene example. The dropdown above the canvas controls preview and export together. Changing it preserves narration. V5 projects default to Standard. Use the Environment dropdown to see every setting. The four thumbnail cards are neighbouring options.

| Mode | Preview width | MP4 | Best use |
|---|---:|---|---|
| Draft | 216 px | 360 × 640 at 15 fps | Timing and revisions |
| Performance | 360 px | 720 × 1280 at 24 fps | Lower-powered PCs |
| Standard | 540 px | 1080 × 1920 at 30 fps | Full-resolution delivery |
| Cinematic | 540 px | 1080 × 1920 at 30 fps | Additional shadows, foliage, particles and vignette |

Draft and Performance simplify geometry and particles and limit x264 to two threads. The ultrafast encoder can produce larger files than Standard. Both browser and renderer still need WebGL 2. The modes are quality settings, not hardware detection. No new AI model is required.

    .\.venv\Scripts\python.exe studio\studio.py --render studio\winter.json --mode Performance

The library includes 21 environments, 30 character presets sharing one rig, 25 gestures, 8 camera movements and 101 props. Scene suggestions use local keyword matching. Each scene supports a single character. Check prop framing and captions in the live preview. Use test_v6.py from the studio directory to check each choice with the local server running.

## Create a film

1. Choose **Paste story**. Paste English narration, one paragraph per shot. A single paragraph is split at sentence endings. For abbreviations or dialogue, use deliberate line breaks and check the scene list. The editor accepts 1–60 scenes of up to 1200 characters each.
2. Select a scene. Edit its text, environment, character, gesture, camera and prop. The initial environment uses keyword matching. Choose **None** to show just the environment. Settings and staging come from the included library. New sets, actors or custom object interactions require new art or code.
3. Choose one of 28 US or UK Kokoro voices for the entire story. Adjust speed, music, mouth movement and captions. **Play** runs a visual draft immediately. **Preview voice** synthesizes audio locally and replaces estimated shot durations. Changing the text, speed, voice or score resets the draft. The preview displays an estimate notice if spoken and written word counts differ. Mouth poses are simple phoneme-based gestures.
4. **Render MP4** generates the timing and audio as needed and renders vertical H.264 video in the selected mode with AAC audio. Wait for **Download MP4**. **Exports** lists the videos and project JSON files in studio/renders. One job runs at a time. The server keeps rendering if you close the tab while the server stays open.
5. **Projects** saves drafts automatically in this browser on this port. Save the JSON before clearing browser data or switching browsers. Use Import to reopen a file. The JSON contains narration and settings. Synthesis caches, including narration, stay under studio/data. To clear them, stop the server and remove the generated WAVs, timing JSON and timed.onnx there. Existing exports are separate.

## Reusable command line

Run from the workspace root. Replace the demo file with a project saved from the dashboard.

    .\.venv\Scripts\python.exe studio\studio.py --render studio\demo.json

The command uses its own loopback port and prints the output path. Each export gets a unique ID. The specialized lighthouse workflow remains under references/source.

## Local dependencies

The installed workspace uses the existing .venv, ONNX Runtime, Kokoro ONNX, NumPy, SoundFile, Playwright, local Chrome, FFmpeg, Node, esbuild, Three.js and the existing character painter. No TTS key or cloud API is used. The studio does not use Remotion for encoding. Keep both model files in models as documented in the main README. For a fresh setup use the workspace root, Python 3.13, Node and FFmpeg on PATH, then install the packages.

    .\.venv\Scripts\python.exe -m pip install -r studio\requirements.txt
    npm.cmd ci --prefix references/source

The browser defaults to C:/Program Files/Google/Chrome/Application/chrome.exe. Set BROWSER_EXE to a compatible Chromium executable to use an open-source browser. The dashboard uses the existing local Inter font and its included licence. Component and model licences still apply.

## Extending the library

- **studio.py** validates the scene schema, runs the loopback service and sends numbered frames to FFmpeg.
- **sound.py** handles local narration, timing cache and a synthesized score.
- **film.ts** defines the 3D sets, camera and character staging. It bundles on startup. Edit library.json for the shared catalog, landscapes.ts for scene geometry, performance.ts for poses and costumes, and objects.ts for custom hand props.
- **web/app.js** contains the editor, story splitting, timeline and playback. **demo.json** is a working schema example.
- **test_ui.py** runs a headless Chrome smoke test against the running server on the default port. It writes a test MP4.

Creator of this edition · Lakshya Gupta (@lxshxya) · revoltz.agency@gmail.com


