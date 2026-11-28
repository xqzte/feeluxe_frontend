import { useEffect, useState } from 'react';
import { myOrders } from '../../api/orders';

const STATUS_LABELS = {
  PENDING_PAYMENT: 'Awaiting Payment',
  PAID: 'Paid',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

const STATUS_COLORS = {
  PENDING_PAYMENT: 'var(--ink-300)',
  PAID: 'var(--gold-500)',
  PROCESSING: 'var(--burgundy-500)',
  SHIPPED: 'var(--burgundy-700)',
  DELIVERED: 'var(--success)',
  CANCELLED: 'var(--error)',
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    myOrders().then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="container" style={{ padding: '48px 24px 96px', maxWidth: '760px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>My Orders</h1>

      {loading ? (
        <p style={{ color: 'var(--ink-500)' }}>Loading…</p>
      ) : orders.length === 0 ? (
        <p style={{ color: 'var(--ink-500)' }}>You haven't placed any orders yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {orders.map((order) => (
            <div key={order.id} style={{ border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-md)', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div className="price" style={{ fontSize: '13px', color: 'var(--ink-500)' }}>
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--ink-500)', marginTop: '2px' }}>
                    {new Date(order.placedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: STATUS_COLORS[order.status],
                    border: `1px solid ${STATUS_COLORS[order.status]}`,
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {STATUS_LABELS[order.status]}
                </span>
              </div>
              <hr className="stitch-line" style={{ margin: '14px 0' }} />
              {order.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                  <span>{item.productName} ({item.size}/{item.color}) × {item.quantity}</span>
                  <span className="price">₦{Number(item.lineTotal).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginTop: '10px', fontSize: '14px' }}>
                <span>Total</span>
                <span className="price">₦{Number(order.total).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
