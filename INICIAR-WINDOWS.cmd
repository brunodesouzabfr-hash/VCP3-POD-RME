@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 scripts/site.py --open
goto finish
:python
python scripts/site.py --open
:finish
if errorlevel 1 pause
