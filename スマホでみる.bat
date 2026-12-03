@echo off
title とっくん算数 - ローカルサーバー
cd /d "%~dp0"

for /f "delims=" %%i in ('powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '169.254.*' -and $_.IPAddress -ne '127.0.0.1' } | Select-Object -First 1 -ExpandProperty IPAddress)"') do set LANIP=%%i

echo スマホを同じWi-Fi（ネットワーク）につないでから、
echo スマホのブラウザで下のURLを開いてください:
echo.
echo   http://%LANIP%:8787/
echo.
echo （終了するにはこのウィンドウを閉じるか Ctrl+C を押してください）
echo.

python -m http.server 8787
