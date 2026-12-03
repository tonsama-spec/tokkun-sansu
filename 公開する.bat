@echo off
title とっくん算数 - 公開スクリプト
rem ============================================================
rem  修正したファイルをGitHubにpushして、GitHub Pagesに反映する
rem ============================================================

cd /d "%~dp0"

echo 変更をチェックしています...
git add -A

git diff --cached --quiet
if %errorlevel%==0 (
    echo.
    echo 変更はありませんでした。公開はスキップします。
    pause
    exit /b 0
)

echo 変更をコミットしています...
git commit -m "Update %date% %time%"
if errorlevel 1 (
    echo.
    echo コミットに失敗しました。
    pause
    exit /b 1
)

echo GitHubにpushしています...
git push origin master
if errorlevel 1 (
    echo.
    echo pushに失敗しました。インターネット接続やログイン状態を確認してください。
    pause
    exit /b 1
)

echo.
echo ----------------------------------------
echo  公開が完了しました！
echo  1分ほど待ってから下のURLで確認してください:
echo  https://tonsama-spec.github.io/tokkun-sansu/
echo ----------------------------------------
pause
