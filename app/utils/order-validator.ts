import type { ShopifyOrder, OrderValidation } from "~/types/order";

export function validateOrder(order: ShopifyOrder): OrderValidation {
  const errors: string[] = [];

  // Validate customer info
  if (!order.customer?.first_name) errors.push("Customer first name is required");
  if (!order.customer?.last_name) errors.push("Customer last name is required");
  if (!order.customer?.phone) errors.push("Customer phone is required");

  // Validate shipping address
  if (!order.shipping_address) {
    errors.push("Shipping address is required");
  } else {
    if (!order.shipping_address.address1) errors.push("Street address is required");
    if (!order.shipping_address.city) errors.push("City is required");
    if (!order.shipping_address.phone) errors.push("Phone number is required");
  }

  // Validate line items
  if (!order.line_items || order.line_items.length === 0) {
    errors.push("At least one product is required");
  } else {
    order.line_items.forEach((item, index) => {
      if (!item.title) errors.push(`Product ${index + 1}: Title is required`);
      if (item.quantity <= 0) errors.push(`Product ${index + 1}: Quantity must be greater than 0`);
      if (!item.price || parseFloat(item.price) <= 0) errors.push(`Product ${index + 1}: Valid price is required`);
    });
  }

  // Validate total price
  if (!order.total_price || parseFloat(order.total_price) <= 0) {
    errors.push("Valid total price is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function transformToZRExpressOrder(order: ShopifyOrder): any {
  const products = order.line_items.map(item => 
    `${item.title} (${item.quantity}x)`
  ).join(', ');

  return {
    nom: order.shipping_address.last_name || order.customer.last_name,
    prenom: order.shipping_address.first_name || order.customer.first_name,
    telephone: order.shipping_address.phone || order.customer.phone,
    adresse: `${order.shipping_address.address1} ${order.shipping_address.address2 || ''}`.trim(),
    commune: order.shipping_address.city,
    wilaya: order.shipping_address.province,
    produit: products,
    prix: parseFloat(order.total_price),
    remarque: `Shopify Order: ${order.name}`,
    stopdesk: false,
  };
}