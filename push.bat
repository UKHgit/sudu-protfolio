@echo off
setlocal

set "MSG=feature update"

if not "%~1"=="" (
    set "MSG=%~1"
)

echo.
echo === Pushing feature edits to GitHub ===
echo Message: %MSG%
echo.

git add -A
git commit -m "%MSG%"
git push origin main

echo.
echo Done.
pause
