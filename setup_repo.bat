@echo off
title Configurador de RhythmicGym App
color 0A

echo ========================================================
echo      CONFIGURACION AUTOMATICA DE REPOSITORIO
echo ========================================================
echo.

echo 1. Buscando instalacion de Git...
:: Intentar añadir rutas comunes de Git al PATH
set PATH=%PATH%;C:\Program Files\Git\cmd;C:\Program Files\Git\bin;%LOCALAPPDATA%\Programs\Git\cmd;C:\Program Files (x86)\Git\cmd;C:\Program Files (x86)\Git\bin

:: Verificar si git esta disponible
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [ERROR CRITICO]
    echo Windows no encuentra 'git.exe'. Aunque lo hayas instalado, no esta en el "PATH".
    echo.
    echo SOLUCION RAPIDA:
    echo 1. Desinstala Git.
    echo 2. Vuelve a instalarlo y MARCA la casilla: "Add Git to PATH" (es muy importante).
    echo 3. O reinicia el ordenador si acabas de instalarlo.
    echo.
    pause
    exit /b
)
echo [OK] Git encontrado.

echo.
echo 2. Configurando usuario local (para poder guardar cambios)...
git config --local user.email "gymnast@rhythmicapp.com"
git config --local user.name "RhythmicGym User"

echo.
echo 3. Guardando archivos del proyecto...
git init
git add .
git commit -m "Initial commit: RhythmicGym App v1.0"

echo.
echo 4. Conectando con GitHub...
echo.
echo ---------------------------------------------------------------------
echo  VE A GITHUB.COM -> CREA UN NUEVO REPOSITORIO (VACIO)
echo  COPIA LA URL (ej: https://github.com/usuario/mi-repo.git)
echo ---------------------------------------------------------------------
echo.
set /p REPO_URL="Pega aqui la URL de tu repositorio y pulsa ENTER: "

if "%REPO_URL%"=="" (
    echo No has introducido ninguna URL. El proceso se detendra aqui.
    pause
    exit /b
)

git branch -M main
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%

echo.
echo 5. Subiendo archivos a GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] Hubo un problema al subir los archivos.
    echo Es posible que necesites iniciar sesion. Si se abre una ventana, inicia sesion en GitHub.
) else (
    echo.
    echo [EXITO] !Tu codigo esta en GitHub!
    echo Ahora puedes ir a Vercel e importar este repositorio.
)

pause
