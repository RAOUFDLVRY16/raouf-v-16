# Shopify App Deployment Steps

## 1. Configure Environment Variables

Replace the placeholders in `.env` with your actual values:
```bash
SHOPIFY_API_KEY=[YOUR_ACTUAL_CLIENT_ID]
SHOPIFY_API_SECRET=[YOUR_ACTUAL_CLIENT_SECRET]
SCOPES=write_products,read_products,write_orders,read_orders
HOST=http://localhost:3000
```

## 2. Update shopify.app.toml

Replace `[MY_CLIENT_ID]` in `shopify.app.toml` with your actual Client ID.

## 3. Link to Existing Shopify Partners App

Run this command to connect your local project to your existing Shopify Partners app:
```bash
shopify app link --client-id=[YOUR_ACTUAL_CLIENT_ID]
```

## 4. Deploy the App

```bash
shopify app deploy
```

## 5. Test the Deployment

```bash
shopify app dev
```

Your Remix app will now replace the existing app in Shopify Partners and be accessible through your development store.