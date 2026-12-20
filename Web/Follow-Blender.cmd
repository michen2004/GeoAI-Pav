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
echo Qixia Atelier - Blender viewer. Use Save As in Blender to stop following the web app.
"%QIXIA_BLENDER%" --factory-startup --disable-autoexec --python-exit-code 3 --python "%~dp0desktop.py" -- --port 8792
if errorlevel 1 pause
