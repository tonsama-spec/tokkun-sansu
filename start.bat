@echo off
rem ============================================================
rem  Ç∆Ç¡Ç≠ÇÒéZêî launcher
rem   - pull the latest changes from git
rem   - start local server (for PC/phone/tablet access) in a new window
rem   - start Claude Code in this folder
rem ============================================================

cd /d "%~dp0"

rem pull the latest changes from git before starting (fails silently if offline or conflicting)
set GIT_TERMINAL_PROMPT=0
git pull --ff-only

rem start local server in a separate window (shows the phone-access URL)
start "Ç∆Ç¡Ç≠ÇÒéZêî server" "%~dp0ÉXÉ}ÉzÇ≈Ç›ÇÈ.bat"

rem start Claude Code in this folder (interactive in this window)
claude

rem uncomment the next line to keep the window open after Claude exits
rem pause
