@echo off
cd /d "%~dp0"
echo Starting Flask server on http://0.0.0.0:5000...
echo Open in browser: http://192.168.3.26:5000
python server.py
pause