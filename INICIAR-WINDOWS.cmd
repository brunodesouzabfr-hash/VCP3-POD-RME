@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 -m api.server --open
goto finish
:python
python -m api.server --open
:finish
if errorlevel 1 pause
