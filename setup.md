# ZR Express Shopify App Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment is already configured with:**
   - Shopify API Key: `ed924eeb4906c42533dc11aa59f2c708`
   - Shopify API Secret: `fa72b9269c96a07522a143d44d761d7c`
   - ZR Express Token: `111c14743a40c4f711274b6fc403704e21cbd15eb1d63b1e98ad470abd0dc7c4`
   - ZR Express Key: `ae24d9fc203f43b19fd6cd8165662cae`

3. **Update your development store URL in `.env`:**
   ```
   SHOPIFY_HOST=your-development-store.myshopify.com
   ```

4. **Link to your Shopify store:**
   ```bash
   npm run config:link
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Run tests:**
   ```bash
   npm test
   ```

## Features Ready

✅ **Orders Management** - `/orders`
- Fetch and display Shopify orders
- Filter by status and search
- Validate orders before sending to ZR Express
- Send orders directly to ZR Express API

✅ **Order Tracking** - `/tracking`
- Check order status from ZR Express
- Set orders ready for shipping
- Real-time status updates

✅ **Dashboard** - `/`
- Overview of recent orders
- Quick navigation to main features

## ZR Express Integration

The app connects to ZR Express API at `https://procolis.com/api_v1` with endpoints:
- `/add_colis` - Create new orders
- `/lire` - Read order status
- `/pret` - Set order ready to ship
- `/tarification` - Get shipping rates

## App Installation

Once running, the app will appear as "ZR Express Integration" in your Shopify admin sidebar.

## Troubleshooting

- Ensure your development store URL is correct in `.env`
- Check that your Shopify app has the required scopes: `read_orders,write_orders`
- Verify ZR Express API credentials are working by testing the tracking feature