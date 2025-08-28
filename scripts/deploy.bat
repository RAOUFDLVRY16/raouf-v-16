@echo off
REM 🚀 Multi-Platform Deployment Script for Windows
REM This script helps deploy your Shopify app to different platforms

setlocal enabledelayedexpansion

REM Colors for output (Windows doesn't support ANSI colors by default)
set "INFO=[INFO]"
set "SUCCESS=[SUCCESS]"
set "WARNING=[WARNING]"
set "ERROR=[ERROR]"

REM Function to print colored output
:print_status
echo %INFO% %~1
goto :eof

:print_success
echo %SUCCESS% %~1
goto :eof

:print_warning
echo %WARNING% %~1
goto :eof

:print_error
echo %ERROR% %~1
goto :eof

REM Check if required environment variables are set
:check_env_vars
call :print_status "Checking environment variables..."

if "%SHOPIFY_API_KEY%"=="" (
    call :print_error "Missing SHOPIFY_API_KEY environment variable"
    call :print_error "Please set it in your .env file or environment"
    exit /b 1
)

if "%SHOPIFY_API_SECRET%"=="" (
    call :print_error "Missing SHOPIFY_API_SECRET environment variable"
    call :print_error "Please set it in your .env file or environment"
    exit /b 1
)

call :print_success "Environment variables check passed"
goto :eof

REM Build the app
:build_app
call :print_status "Building the app..."

call npm run build
if %errorlevel% neq 0 (
    call :print_error "Build failed"
    exit /b 1
)

call :print_success "App built successfully"
goto :eof

REM Deploy to Vercel
:deploy_vercel
call :print_status "Deploying to Vercel..."

vercel --prod
if %errorlevel% neq 0 (
    call :print_error "Vercel deployment failed"
    exit /b 1
)

call :print_success "Deployed to Vercel successfully"
goto :eof

REM Deploy to Render
:deploy_render
call :print_status "Deploying to Render..."
call :print_warning "Render deployment requires Git push to connected repository"
call :print_status "Make sure your repository is connected to Render"

git add .
git commit -m "Deploy to Render - %date% %time%"
git push

call :print_success "Code pushed to Git. Render will auto-deploy"
goto :eof

REM Deploy to Railway
:deploy_railway
call :print_status "Deploying to Railway..."

railway up
if %errorlevel% neq 0 (
    call :print_error "Railway deployment failed"
    exit /b 1
)

call :print_success "Deployed to Railway successfully"
goto :eof

REM Deploy to Netlify
:deploy_netlify
call :print_status "Deploying to Netlify..."
call :print_warning "Netlify deployment requires Git push to connected repository"
call :print_status "Make sure your repository is connected to Netlify"

git add .
git commit -m "Deploy to Netlify - %date% %time%"
git push

call :print_success "Code pushed to Git. Netlify will auto-deploy"
goto :eof

REM Deploy to Shopify
:deploy_shopify
call :print_status "Deploying to Shopify..."

shopify app deploy
if %errorlevel% neq 0 (
    call :print_error "Shopify deployment failed"
    exit /b 1
)

call :print_success "Deployed to Shopify successfully"
goto :eof

REM Main deployment function
:main
set "platform=%~1"

if "%platform%"=="" (
    call :print_error "Please specify a deployment platform"
    call :print_status "Usage: deploy.bat ^<platform^>"
    call :print_status "Available platforms: vercel, render, railway, netlify, shopify, all"
    exit /b 1
)

call :print_status "Starting deployment process..."

REM Check environment variables
call :check_env_vars
if %errorlevel% neq 0 exit /b 1

REM Build the app
call :build_app
if %errorlevel% neq 0 exit /b 1

REM Deploy based on platform
if "%platform%"=="vercel" (
    call :deploy_vercel
) else if "%platform%"=="render" (
    call :deploy_render
) else if "%platform%"=="railway" (
    call :deploy_railway
) else if "%platform%"=="netlify" (
    call :deploy_netlify
) else if "%platform%"=="shopify" (
    call :deploy_shopify
) else if "%platform%"=="all" (
    call :deploy_vercel
    call :deploy_render
    call :deploy_railway
    call :deploy_netlify
    call :deploy_shopify
) else (
    call :print_error "Unknown platform: %platform%"
    call :print_status "Available platforms: vercel, render, railway, netlify, shopify, all"
    exit /b 1
)

call :print_success "Deployment completed successfully!"
goto :eof

REM Check if platform argument is provided
if "%~1"=="" (
    call :print_error "Please specify a deployment platform"
    call :print_status "Usage: deploy.bat ^<platform^>"
    call :print_status "Available platforms: vercel, render, railway, netlify, shopify, all"
    exit /b 1
)

REM Run main function
call :main "%~1"
