export interface ShopifyOrder {
  id: string;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
  total_price: string;
  subtotal_price: string;
  total_tax: string;
  currency: string;
  financial_status: string;
  fulfillment_status: string | null;
  customer: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
  shipping_address: {
    first_name: string;
    last_name: string;
    address1: string;
    address2: string;
    city: string;
    province: string;
    country: string;
    zip: string;
    phone: string;
  };
  line_items: Array<{
    id: string;
    title: string;
    quantity: number;
    price: string;
    variant_title: string;
    sku: string;
  }>;
}

export interface ZRExpressOrder {
  nom: string;
  prenom: string;
  telephone: string;
  adresse: string;
  commune: string;
  wilaya: string;
  produit: string;
  prix: number;
  remarque?: string;
  stopdesk?: boolean;
}

export interface ZRExpressResponse {
  success: boolean;
  data?: any;
  error?: string;
  tracking_number?: string;
}

export interface OrderValidation {
  isValid: boolean;
  errors: string[];
}