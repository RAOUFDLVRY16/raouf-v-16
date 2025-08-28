import type { ActionFunctionArgs } from "@remix-run/node";
import { authenticate } from "../shopify.server";

export async function action({ request }: ActionFunctionArgs) {
  const { topic, shop, session, admin, payload } = await authenticate.webhook(request);

  if (!admin) {
    throw new Response();
  }

  // Handle new order webhook
  console.log(`New order created: ${payload.name} for shop ${shop}`);
  
  // You can add logic here to automatically process orders
  // or store them in a database for later processing
  
  return new Response();
}