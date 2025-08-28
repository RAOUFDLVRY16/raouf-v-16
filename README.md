# ZR Express Shopify Integration

A complete Shopify embedded app for managing orders and integrating with ZR Express delivery service.

## Features

✅ **Order Management**
- Fetch and display Shopify orders
- Filter and search orders by status, date, customer
- Real-time order validation before sending

✅ **ZR Express Integration**
- Direct API integration with ZR Express
- Create orders (`/add_colis`)
- Check order status (`/lire`)
- Set orders ready to ship (`/pret`)
- Get shipping rates (`/tarification`)

✅ **User Interface**
- Clean, responsive admin interface
- Shopify Polaris design system
- Modal dialogs for order details
- Navigation sidebar

✅ **Testing**
- Unit tests for order validation
- Integration tests for ZR Express API
- Automated testing with Vitest

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment setup:**
   ```bash
   cp .env.example .env
   ```
   Fill in your Shopify app credentials in `.env`

3. **Link app configuration:**
   ```bash
   npm run config:link
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Run tests:**
   ```bash
   npm test
   ```

## ZR Express Configuration

The app is pre-configured with ZR Express API credentials:
- Base URL: `https://procolis.com/api_v1`
- Token and Key are included in `.env.example`

## Usage

1. **Dashboard**: Overview of recent orders and quick actions
2. **Orders**: Manage all Shopify orders, validate, and send to ZR Express
3. **Tracking**: Check order status and set orders ready for shipping

## API Endpoints

- `GET /orders` - List and filter orders
- `POST /orders` - Send order to ZR Express
- `POST /tracking` - Check order status or set ready

## Development

- Built with Node.js + TypeScript
- Remix framework for full-stack React
- Shopify CLI for embedded app development
- Shopify Polaris for UI components
- Vitest for testing

The app appears as "ZR Express Integration" in your Shopify admin sidebar once installed.