@echo off
rem ============================================================
rem  Push portfolio updates to GitHub
rem  Usage:  push.bat                 (default commit message)
rem          push.bat "my message"    (custom commit message)
rem ============================================================
setlocal
cd /d "%~dp0"

set "REMOTE=https://github.com/UKHgit/sudu-protfolio.git"
set "BRANCH=main"
set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update portfolio website"

echo.
echo === Pushing to %REMOTE% (%BRANCH%) ===
echo.

where git >nul 2>&1
if errorlevel 1 goto :nogit

rem --- make sure this folder is a git repository -----------------
git rev-parse --is-inside-work-tree >nul 2>&1
if not errorlevel 1 goto :repo_ok
echo No git repository found, initialising...
git init >nul
if errorlevel 1 goto :failed

:repo_ok
rem --- make sure the origin remote exists ------------------------
git remote get-url origin >nul 2>&1
if not errorlevel 1 goto :remote_ok
echo Adding origin remote...
git remote add origin "%REMOTE%"
if errorlevel 1 goto :failed

:remote_ok
rem --- commit author, only if git has no identity configured -----
git config user.email >nul 2>&1
if not errorlevel 1 goto :identity_ok
echo Setting commit author (edit later with: git config user.name / user.email)
git config user.name "UKHgit"
git config user.email "ukhgit@users.noreply.github.com"

:identity_ok
rem --- stage everything -----------------------------------------
git add -A
if errorlevel 1 goto :failed

git diff --cached --quiet
if not errorlevel 1 goto :nothing_to_commit

echo Committing: %MSG%
git commit -m "%MSG%"
if errorlevel 1 goto :failed
goto :push

:nothing_to_commit
echo No new changes to commit.

:push
rem --- make sure we are on the right branch -----------------------
git symbolic-ref --short HEAD >nul 2>&1
if errorlevel 1 (
  git checkout -b %BRANCH%
  if errorlevel 1 goto :failed
)

echo Pushing...
git push -u origin HEAD:%BRANCH%
if errorlevel 1 goto :failed

echo.
echo Done. Changes are on GitHub: %REMOTE%
echo Netlify will rebuild automatically if it is connected to this repo.
goto :end

:nogit
echo ERROR: Git is not installed, or "git" is not on your PATH.
echo Install it from https://git-scm.com/download/win and run this again.
goto :end

:failed
echo.
echo ERROR: something went wrong. Read the message above.
goto :end

:end
echo.
pause
endlocal
