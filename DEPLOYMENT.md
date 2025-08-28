# 🚀 Multi-Platform Deployment Guide

This guide explains how to deploy your Shopify app to different platforms.

## 📋 Prerequisites

1. **Shopify App Setup**: Ensure your app is created in Shopify Partners dashboard
2. **Environment Variables**: Set up all required environment variables
3. **Git Repository**: Push your code to a Git repository

## 🔧 Environment Variables Setup

### Required Variables

Create a `.env` file in your project root with these variables:

```bash
# Shopify API Credentials
SHOPIFY_API_KEY=your_shopify_api_key_here
SHOPIFY_API_SECRET=your_shopify_api_secret_here

# App Configuration
SHOPIFY_SCOPES=read_products,write_products,read_orders,write_orders
SHOPIFY_HOST=${APP_DEPLOY_URL:-https://localhost:3000}

# ZR Integration (Optional)
ZR_TOKEN=your_zr_token_here
ZR_KEY=your_zr_key_here
ZR_API_BASE=https://api.zr.com

# Deployment URL (Set this for production)
APP_DEPLOY_URL=https://your-app-domain.com
```

### Environment Detection

The app automatically detects the environment:
- **Development**: Uses `localhost:3000`
- **Production**: Uses `APP_DEPLOY_URL` or `SHOPIFY_APP_URL`

## 🌐 Platform-Specific Deployment

### 1. Vercel Deployment

#### Setup
1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`

#### Deploy
```bash
# Deploy to Vercel
vercel --prod

# Set environment variables
vercel env add SHOPIFY_API_KEY
vercel env add SHOPIFY_API_SECRET
vercel env add APP_DEPLOY_URL
vercel env add SHOPIFY_SCOPES
```

#### Configuration
- Build Command: `npm run build`
- Output Directory: `public`
- Install Command: `npm install`

### 2. Render Deployment

#### Setup
1. Connect your Git repository to Render
2. Use the `render.yaml` file for automatic configuration

#### Deploy
1. Push to your Git repository
2. Render will automatically deploy using the `render.yaml` configuration
3. Set environment variables in Render dashboard:
   - `SHOPIFY_API_KEY`
   - `SHOPIFY_API_SECRET`
   - `APP_DEPLOY_URL`
   - `ZR_TOKEN` (if using)
   - `ZR_KEY` (if using)

#### Configuration
- Build Command: `npm run build`
- Start Command: `npm start`
- Environment: Node.js

### 3. Railway Deployment

#### Setup
1. Install Railway CLI: `npm i -g @railway/cli`
2. Login: `railway login`

#### Deploy
```bash
# Deploy to Railway
railway up

# Set environment variables
railway variables set SHOPIFY_API_KEY=your_key
railway variables set SHOPIFY_API_SECRET=your_secret
railway variables set APP_DEPLOY_URL=https://your-app.railway.app
```

### 4. Netlify Deployment

#### Setup
1. Connect your Git repository to Netlify
2. Configure build settings

#### Deploy
1. Push to your Git repository
2. Netlify will automatically deploy
3. Set environment variables in Netlify dashboard

#### Configuration
- Build Command: `npm run build`
- Publish Directory: `public`
- Functions Directory: `netlify/functions`

## 🔄 Post-Deployment Steps

### 1. Update Shopify Configuration

After deploying, update your `shopify.app.toml`:

```toml
application_url = "https://your-new-domain.com"
redirect_urls = [
  "https://your-new-domain.com/auth/callback",
  "https://your-new-domain.com/auth/shopify/callback",
  "https://your-new-domain.com/api/auth/callback",
  "https://your-new-domain.com/auth/shopify"
]
```

### 2. Deploy to Shopify

```bash
shopify app deploy
```

### 3. Test OAuth Flow

1. Install the app on a development store
2. Verify authentication works
3. Check webhook delivery

## 🚨 Common Issues & Solutions

### 500 Internal Server Error

**Cause**: Wrong `APP_DEPLOY_URL` or environment variables
**Solution**: 
1. Check all environment variables are set correctly
2. Verify `APP_DEPLOY_URL` matches your actual deployment URL
3. Ensure `SHOPIFY_API_KEY` and `SHOPIFY_API_SECRET` are correct

### OAuth Callback Issues

**Cause**: Mismatched redirect URLs
**Solution**:
1. Update `shopify.app.toml` with correct URLs
2. Ensure `APP_DEPLOY_URL` is set correctly
3. Redeploy to Shopify after URL changes

### Build Failures

**Cause**: Dependency conflicts or build errors
**Solution**:
1. Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
2. Check Node.js version compatibility
3. Verify all dependencies are compatible

### Environment Variable Issues

**Cause**: Variables not set or wrong values
**Solution**:
1. Double-check all required variables are set
2. Verify variable names match exactly
3. Restart deployment after variable changes

## 🔍 Troubleshooting

### Check Deployment Logs

```bash
# Vercel
vercel logs your-deployment-url

# Render
# Check in Render dashboard

# Railway
railway logs
```

### Verify Environment Variables

```bash
# Check if variables are accessible
echo $SHOPIFY_API_KEY
echo $APP_DEPLOY_URL
```

### Test Locally

```bash
# Test with production environment variables
NODE_ENV=production APP_DEPLOY_URL=https://your-domain.com npm run dev
```

## 📚 Additional Resources

- [Shopify App Development](https://shopify.dev/docs/apps)
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Netlify Documentation](https://docs.netlify.com)

## 🆘 Support

If you encounter issues:
1. Check the logs for your deployment platform
2. Verify all environment variables are set correctly
3. Ensure your Shopify app configuration is updated
4. Test the OAuth flow step by step

---

**Remember**: Always update your `APP_DEPLOY_URL` when switching between platforms or changing domains!
