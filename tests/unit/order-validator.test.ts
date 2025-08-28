import { describe, it, expect } from 'vitest';
import { validateOrder, transformToZRExpressOrder } from '../../app/utils/order-validator';
import type { ShopifyOrder } from '../../app/types/order';

const mockOrder: ShopifyOrder = {
  id: '123',
  name: '#1001',
  email: 'test@example.com',
  created_at: '2023-01-01',
  updated_at: '2023-01-01',
  total_price: '100.00',
  subtotal_price: '90.00',
  total_tax: '10.00',
  currency: 'DZD',
  financial_status: 'paid',
  fulfillment_status: null,
  customer: {
    id: '456',
    first_name: 'John',
    last_name: 'Doe',
    email: 'john@example.com',
    phone: '+213555123456',
  },
  shipping_address: {
    first_name: 'John',
    last_name: 'Doe',
    address1: '123 Main St',
    address2: '',
    city: 'Algiers',
    province: 'Algiers',
    country: 'Algeria',
    zip: '16000',
    phone: '+213555123456',
  },
  line_items: [
    {
      id: '789',
      title: 'Test Product',
      quantity: 2,
      price: '45.00',
      variant_title: 'Red',
      sku: 'TEST-001',
    },
  ],
};

describe('Order Validator', () => {
  it('should validate a complete order', () => {
    const result = validateOrder(mockOrder);
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should detect missing customer name', () => {
    const invalidOrder = { ...mockOrder };
    invalidOrder.customer.first_name = '';
    
    const result = validateOrder(invalidOrder);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Customer first name is required');
  });

  it('should detect missing shipping address', () => {
    const invalidOrder = { ...mockOrder };
    invalidOrder.shipping_address.address1 = '';
    
    const result = validateOrder(invalidOrder);
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Street address is required');
  });

  it('should transform order to ZR Express format', () => {
    const zrOrder = transformToZRExpressOrder(mockOrder);
    
    expect(zrOrder.nom).toBe('Doe');
    expect(zrOrder.prenom).toBe('John');
    expect(zrOrder.telephone).toBe('+213555123456');
    expect(zrOrder.commune).toBe('Algiers');
    expect(zrOrder.prix).toBe(100);
    expect(zrOrder.produit).toBe('Test Product (2x)');
  });
});