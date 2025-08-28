import type { ZRExpressOrder, ZRExpressResponse } from "~/types/order";

export class ZRExpressService {
  private token: string;
  private key: string;
  private baseUrl: string;

  constructor() {
    this.token = process.env.ZR_TOKEN!;
    this.key = process.env.ZR_KEY!;
    this.baseUrl = process.env.ZR_API_BASE!;
  }

  async createOrder(order: ZRExpressOrder): Promise<ZRExpressResponse> {
    try {
      const formData = new FormData();
      formData.append('token', this.token);
      formData.append('key', this.key);
      Object.entries(order).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      const response = await fetch(`${this.baseUrl}/add_colis`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        return { success: false, error: data.message || 'Failed to create order' };
      }

      return { 
        success: true, 
        data, 
        tracking_number: data.tracking 
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  async getOrderStatus(trackingNumber: string): Promise<ZRExpressResponse> {
    try {
      const formData = new FormData();
      formData.append('token', this.token);
      formData.append('key', this.key);
      formData.append('tracking', trackingNumber);

      const response = await fetch(`${this.baseUrl}/lire`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        return { success: false, error: data.message || 'Failed to get order status' };
      }

      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  async setOrderReady(trackingNumber: string): Promise<ZRExpressResponse> {
    try {
      const formData = new FormData();
      formData.append('token', this.token);
      formData.append('key', this.key);
      formData.append('tracking', trackingNumber);

      const response = await fetch(`${this.baseUrl}/pret`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        return { success: false, error: data.message || 'Failed to set order ready' };
      }

      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  async getShippingRates(commune: string): Promise<ZRExpressResponse> {
    try {
      const formData = new FormData();
      formData.append('token', this.token);
      formData.append('key', this.key);
      formData.append('commune', commune);

      const response = await fetch(`${this.baseUrl}/tarification`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok || !data.success) {
        return { success: false, error: data.message || 'Failed to get shipping rates' };
      }

      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }
}