@echo off
setlocal
cd /d "%~dp0"
if not defined QIXIA_BLENDER set "QIXIA_BLENDER=D:\steam\steamapps\common\Blender\blender.exe"
if not exist "%QIXIA_BLENDER%" set "QIXIA_BLENDER=%ProgramFiles%\Blender Foundation\Blender 5.3\blender.exe"
if not exist "%QIXIA_BLENDER%" (
  echo Blender 5.3 required. Set QIXIA_BLENDER to the full path of blender.exe.
  pause
  exit /b 1
)
echo Qixia Atelier - http://127.0.0.1:8792/
echo Keep this window open while designing. Use Save - Stop in the web app to close the service.
powershell.exe -NoProfile -NonInteractive -Command "try {if ((Invoke-RestMethod -Uri 'http://127.0.0.1:8792/api/ping' -TimeoutSec 2).id -eq 'qixia-atelier-v2') { Start-Process 'http://127.0.0.1:8792/'; exit 0 }} catch {}; exit 1"
if not errorlevel 1 exit /b 0
"%QIXIA_BLENDER%" --background --factory-startup --disable-autoexec "%~dp0..\Blender\Qixia-Readable.blend" --python-exit-code 3 --python "%~dp0server.py" -- --port 8792 --open
if errorlevel 1 pause
