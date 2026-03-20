@echo off
cd /d "c:\React projects\CIVIC_ISSUE\backend"
echo Installing dependencies...
venv\Scripts\python.exe -m pip install -r requirements.txt
echo PIP EXIT CODE: %ERRORLEVEL%
if %ERRORLEVEL% NEQ 0 (
    echo Pip failed. Exiting.
    exit /b %ERRORLEVEL%
)
echo Starting Flask...
venv\Scripts\python.exe app.py
