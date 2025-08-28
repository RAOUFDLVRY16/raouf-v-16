#!/bin/bash

# 🚀 Multi-Platform Deployment Script
# This script helps deploy your Shopify app to different platforms

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required environment variables are set
check_env_vars() {
    print_status "Checking environment variables..."
    
    local required_vars=("SHOPIFY_API_KEY" "SHOPIFY_API_SECRET")
    local missing_vars=()
    
    for var in "${required_vars[@]}"; do
        if [ -z "${!var}" ]; then
            missing_vars+=("$var")
        fi
    done
    
    if [ ${#missing_vars[@]} -ne 0 ]; then
        print_error "Missing required environment variables: ${missing_vars[*]}"
        print_error "Please set them in your .env file or environment"
        exit 1
    fi
    
    print_success "Environment variables check passed"
}

# Build the app
build_app() {
    print_status "Building the app..."
    
    if npm run build; then
        print_success "App built successfully"
    else
        print_error "Build failed"
        exit 1
    fi
}

# Deploy to Vercel
deploy_vercel() {
    print_status "Deploying to Vercel..."
    
    if command -v vercel &> /dev/null; then
        vercel --prod
        print_success "Deployed to Vercel successfully"
    else
        print_error "Vercel CLI not found. Install with: npm i -g vercel"
        exit 1
    fi
}

# Deploy to Render
deploy_render() {
    print_status "Deploying to Render..."
    print_warning "Render deployment requires Git push to connected repository"
    print_status "Make sure your repository is connected to Render"
    
    git add .
    git commit -m "Deploy to Render - $(date)"
    git push
    
    print_success "Code pushed to Git. Render will auto-deploy"
}

# Deploy to Railway
deploy_railway() {
    print_status "Deploying to Railway..."
    
    if command -v railway &> /dev/null; then
        railway up
        print_success "Deployed to Railway successfully"
    else
        print_error "Railway CLI not found. Install with: npm i -g @railway/cli"
        exit 1
    fi
}

# Deploy to Netlify
deploy_netlify() {
    print_status "Deploying to Netlify..."
    print_warning "Netlify deployment requires Git push to connected repository"
    print_status "Make sure your repository is connected to Netlify"
    
    git add .
    git commit -m "Deploy to Netlify - $(date)"
    git push
    
    print_success "Code pushed to Git. Netlify will auto-deploy"
}

# Deploy to Shopify
deploy_shopify() {
    print_status "Deploying to Shopify..."
    
    if command -v shopify &> /dev/null; then
        shopify app deploy
        print_success "Deployed to Shopify successfully"
    else
        print_error "Shopify CLI not found. Install with: npm install -g @shopify/cli"
        exit 1
    fi
}

# Main deployment function
main() {
    local platform=$1
    
    print_status "Starting deployment process..."
    
    # Check environment variables
    check_env_vars
    
    # Build the app
    build_app
    
    # Deploy based on platform
    case $platform in
        "vercel")
            deploy_vercel
            ;;
        "render")
            deploy_render
            ;;
        "railway")
            deploy_railway
            ;;
        "netlify")
            deploy_netlify
            ;;
        "shopify")
            deploy_shopify
            ;;
        "all")
            deploy_vercel
            deploy_render
            deploy_railway
            deploy_netlify
            deploy_shopify
            ;;
        *)
            print_error "Unknown platform: $platform"
            print_status "Available platforms: vercel, render, railway, netlify, shopify, all"
            exit 1
            ;;
    esac
    
    print_success "Deployment completed successfully!"
}

# Check if platform argument is provided
if [ $# -eq 0 ]; then
    print_error "Please specify a deployment platform"
    print_status "Usage: ./deploy.sh <platform>"
    print_status "Available platforms: vercel, render, railway, netlify, shopify, all"
    exit 1
fi

# Run main function
main "$1"
