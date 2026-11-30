export interface Product {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  price: number;
  stock?: number;
  imageUrl?: string;
  isAccessory?: boolean;
  uom?: string;
  categName?: string;
}

export interface OrderPayload {
  productId: string;
  slug?: string;
  productName?: string;
  isAccessory?: boolean;
  quantity: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  districtCode?: string;
  note?: string;
  cylinderAction?: 'exchange' | 'new';
  referralCode?: string;
}

export interface OrderResponse {
  success: boolean;
  orderId?: string;
  orderName?: string;
  message?: string;
}
