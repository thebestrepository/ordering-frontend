const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

export interface Order {
  id: number;
  customerName: string;
  createdAt: string;
  status: string;
  total: number;
}

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch(`${BASE_URL}/api/orders`);
  if (!res.ok) throw new Error(`Failed to fetch orders: ${res.status}`);
  return res.json();
}

export async function createOrder(
  order: Omit<Order, 'id' | 'createdAt'>,
): Promise<Order> {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error(`Failed to create order: ${res.status}`);
  return res.json();
}
