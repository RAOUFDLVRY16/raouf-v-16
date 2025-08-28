import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ZRExpressService } from '../../app/services/zr-express.server';

// Mock environment variables
vi.mock('process', () => ({
  env: {
    ZR_EXPRESS_TOKEN: 'test-token',
    ZR_EXPRESS_KEY: 'test-key',
    ZR_EXPRESS_BASE_URL: 'https://test-api.com',
  },
}));

// Mock fetch
global.fetch = vi.fn();

describe('ZR Express Service', () => {
  let service: ZRExpressService;

  beforeEach(() => {
    service = new ZRExpressService();
    vi.clearAllMocks();
  });

  it('should create order successfully', async () => {
    const mockResponse = {
      success: true,
      tracking: 'ZR123456789',
      message: 'Order created successfully',
    };

    (fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const order = {
      nom: 'Doe',
      prenom: 'John',
      telephone: '+213555123456',
      adresse: '123 Main St',
      commune: 'Algiers',
      wilaya: 'Algiers',
      produit: 'Test Product',
      prix: 100,
      remarque: 'Test order',
      stopdesk: false,
    };

    const result = await service.createOrder(order);

    expect(result.success).toBe(true);
    expect(result.tracking_number).toBe('ZR123456789');
    expect(fetch).toHaveBeenCalledWith(
      'https://test-api.com/add_colis',
      expect.objectContaining({
        method: 'POST',
        body: expect.any(FormData),
      })
    );
  });

  it('should handle API errors', async () => {
    (fetch as any).mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ success: false, message: 'API Error' }),
    });

    const order = {
      nom: 'Doe',
      prenom: 'John',
      telephone: '+213555123456',
      adresse: '123 Main St',
      commune: 'Algiers',
      wilaya: 'Algiers',
      produit: 'Test Product',
      prix: 100,
    };

    const result = await service.createOrder(order);

    expect(result.success).toBe(false);
    expect(result.error).toBe('API Error');
  });

  it('should get order status', async () => {
    const mockResponse = {
      success: true,
      status: 'shipped',
      tracking: 'ZR123456789',
    };

    (fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await service.getOrderStatus('ZR123456789');

    expect(result.success).toBe(true);
    expect(result.data.status).toBe('shipped');
  });
});