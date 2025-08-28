import { shopifyApp } from "@shopify/shopify-app-remix/server";
import { MemorySessionStorage } from "@shopify/shopify-app-session-storage-memory";
import { restResources } from "@shopify/shopify-api/rest/admin/2023-10";

// Dynamic app URL detection
const getAppUrl = () => {
  // Priority: APP_DEPLOY_URL > SHOPIFY_APP_URL > localhost
  const deployUrl = process.env.APP_DEPLOY_URL;
  const shopifyUrl = process.env.SHOPIFY_APP_URL;
  const isProduction = process.env.NODE_ENV === 'production';
  
  if (deployUrl) {
    return deployUrl;
  }
  
  if (shopifyUrl) {
    return shopifyUrl;
  }
  
  // Default to localhost for development
  return isProduction ? 'https://localhost:3000' : 'https://localhost:3000';
};

const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY!,
  apiSecretKey: process.env.SHOPIFY_API_SECRET!,
  apiVersion: "2023-10",
  scopes: process.env.SHOPIFY_SCOPES?.split(",") || ["read_orders", "write_orders"],
  appUrl: getAppUrl(),
  authPathPrefix: "/auth",
  sessionStorage: new MemorySessionStorage(),
  distribution: "ShopifyPlus",
  restResources,
});

export default shopify;
export const apiVersion = "2023-10";
export const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
export const authenticate = shopify.authenticate;