@echo off
cd /d "%~dp0"
".venv\Scripts\python.exe" -c "from urllib.request import urlopen;import json,webbrowser; u='http://127.0.0.1:7864'; assert 'voices' in json.load(urlopen(u+'/options',timeout=2)); webbrowser.open(u)" 2>nul
if not errorlevel 1 exit /b 0
".venv\Scripts\python.exe" studio\studio.py --open
if errorlevel 1 pause
