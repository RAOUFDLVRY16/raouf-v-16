# 🚀 Quick Start Guide

Get your Shopify app deployed in minutes!

## ⚡ Quick Deploy to Vercel

1. **Set environment variables:**
   ```bash
   # Create .env file
   SHOPIFY_API_KEY=your_shopify_api_key
   SHOPIFY_API_SECRET=your_shopify_api_secret
   APP_DEPLOY_URL=https://your-app.vercel.app
   SHOPIFY_SCOPES=read_products,write_products,read_orders,write_orders
   ```

2. **Deploy:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

3. **Update Shopify:**
   ```bash
   shopify app deploy
   ```

## 🌐 Deploy to Other Platforms

### Render
```bash
# Push to Git (connected to Render)
git add .
git commit -m "Deploy to Render"
git push
```

### Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy
railway up
```

### Netlify
```bash
# Push to Git (connected to Netlify)
git add .
git commit -m "Deploy to Netlify"
git push
```

## 🔧 Using Deployment Scripts

### Linux/Mac
```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh vercel
```

### Windows
```cmd
scripts\deploy.bat vercel
```

## 📋 Required Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SHOPIFY_API_KEY` | Your Shopify app API key | ✅ |
| `SHOPIFY_API_SECRET` | Your Shopify app secret | ✅ |
| `APP_DEPLOY_URL` | Your production URL | ✅ |
| `SHOPIFY_SCOPES` | App permissions | ✅ |
| `ZR_TOKEN` | ZR integration token | ❌ |
| `ZR_KEY` | ZR integration key | ❌ |

## 🚨 Common Issues

- **500 Error**: Check `APP_DEPLOY_URL` matches your actual domain
- **OAuth Issues**: Update `shopify.app.toml` after deployment
- **Build Failures**: Clear `node_modules` and reinstall

## 📚 Full Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guides.
