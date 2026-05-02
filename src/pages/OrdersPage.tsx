import { useEffect, useState } from 'react';
import { fetchOrders, type Order } from '../services/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading orders…</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              {['ID', 'Customer', 'Status', 'Total', 'Created'].map((h) => (
                <th
                  key={h}
                  style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ccc' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td style={{ padding: '8px' }}>{o.id}</td>
                <td style={{ padding: '8px' }}>{o.customerName}</td>
                <td style={{ padding: '8px' }}>{o.status}</td>
                <td style={{ padding: '8px' }}>${o.total.toFixed(2)}</td>
                <td style={{ padding: '8px' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
