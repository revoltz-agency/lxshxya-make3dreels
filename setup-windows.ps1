# One-command Windows setup. Zero budget: Kokoro default, Qwen optional (INSTALL.md).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (-not (Test-Path ".venv\Scripts\python.exe")) { py -3.12 -m venv .venv }
& ".venv\Scripts\python.exe" -m pip install --upgrade pip
& ".venv\Scripts\python.exe" -m pip install -r studio\requirements.txt
foreach ($f in @("models\kokoro-v1.0.onnx","models\voices-v1.0.bin")) {
  if (-not (Test-Path $f)) { Write-Warning "Missing $f - download Kokoro model files, see INSTALL.md" } }
foreach ($c in @("ffmpeg","node")) {
  if (-not (Get-Command $c -ErrorAction SilentlyContinue)) { Write-Warning "$c not on PATH - install it (free) before rendering" } }
& ".venv\Scripts\python.exe" -m py_compile studio\voice_config.py studio\caption_engine.py studio\mechanism_templates.py studio\qa_gate.py
Write-Host "Setup OK. Launching Studio (Kokoro default)..."
& ".\Launch Studio.cmd"
