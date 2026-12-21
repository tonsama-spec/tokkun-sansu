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

echo キャッシュよけの番号を更新しています...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$v = Get-Date -Format 'yyyyMMddHHmm'; $p = Join-Path '%~dp0' 'index.html'; $enc = [Text.UTF8Encoding]::new($false); $t = [IO.File]::ReadAllText($p, $enc); $n = [Text.RegularExpressions.Regex]::Replace($t, '\?v=[0-9A-Za-z]+', ('?v=' + $v)); if ($n -ne $t) { [IO.File]::WriteAllText($p, $n, $enc) }; Write-Host ('  -> ?v=' + $v)"
if errorlevel 1 (
    echo.
    echo 番号の更新に失敗しました。
    pause
    exit /b 1
)
rem 書きかえた index.html も commit にふくめる
git add -A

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
