import type { CartItem, CheckoutAddress } from '../lib/types';
import { products } from '../lib/productUtils';

export interface MockOrderPayload {
  customer: CheckoutAddress;
  items: Array<{ productId: string; name: string; quantity: number; variant: string; unitPrice: number }>;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
}

/**
 * Front-end placeholder for a future POST /api/orders endpoint.
 * Replace this function with fetch('/api/orders', ...) when the admin/backend is ready.
 */
export async function submitMockOrder(payload: MockOrderPayload): Promise<{ orderId: string; status: 'received' }> {
  const order = {
    ...payload,
    items: payload.items.map((item) => ({ ...item })),
  };
  console.groupCollapsed('%c[Bhagat Nutrition] Mock order request', 'color:#f03224;font-weight:bold');
  console.log('POST /api/orders (mock)', order);
  console.groupEnd();
  await Promise.resolve();
  return { orderId: `BN-${Date.now().toString().slice(-8)}`, status: 'received' };
}

export function buildOrderItems(items: CartItem[]) {
  return items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return product ? [{ productId: product.id, name: product.name, quantity: item.quantity, variant: item.variant, unitPrice: product.price }] : [];
  });
}
