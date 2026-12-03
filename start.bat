@echo off
rem ============================================================
rem  ‚Æ‚Á‚­‚ñZ” launcher
rem   - start local server (for PC/phone/tablet access) in a new window
rem   - start Claude Code in this folder
rem ============================================================

cd /d "%~dp0"

rem start local server in a separate window (shows the phone-access URL)
start "‚Æ‚Á‚­‚ñZ” server" "%~dp0ƒXƒ}ƒz‚Å‚İ‚é.bat"

rem start Claude Code in this folder (interactive in this window)
claude

rem uncomment the next line to keep the window open after Claude exits
rem pause
