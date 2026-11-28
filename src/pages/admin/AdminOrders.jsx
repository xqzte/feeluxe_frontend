import { useEffect, useState } from 'react';
import { allOrdersAdmin, advanceOrderStatus } from '../../api/orders';

const STATUS_LABELS = {
  PENDING_PAYMENT: 'Awaiting Payment',
  PAID: 'Paid — Needs Processing',
  PROCESSING: 'Processing — Ready to Ship',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

// Orders needing action from your girlfriend surface first: PAID (needs
// packing) then PROCESSING (needs shipping) - that's the actual work queue.
// Everything else (awaiting payment, already shipped/delivered/cancelled)
// is informational and sits below.
const PRIORITY_ORDER = ['PAID', 'PROCESSING', 'PENDING_PAYMENT', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const NEXT_ACTION = {
  PAID: { action: 'process', label: 'Mark Processing' },
  PROCESSING: { action: 'ship', label: 'Mark Shipped' },
  SHIPPED: { action: 'deliver', label: 'Mark Delivered' },
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = () => {
    setLoading(true);
    allOrdersAdmin(0, 100).then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAdvance = async (orderId, action) => {
    setBusyId(orderId);
    try {
      await advanceOrderStatus(orderId, action);
      load();
    } finally {
      setBusyId(null);
    }
  };

  const sorted = [...orders].sort((a, b) => PRIORITY_ORDER.indexOf(a.status) - PRIORITY_ORDER.indexOf(b.status));
  const needsAttention = sorted.filter((o) => o.status === 'PAID' || o.status === 'PROCESSING');
  const rest = sorted.filter((o) => o.status !== 'PAID' && o.status !== 'PROCESSING');

  const renderOrder = (order) => {
    const next = NEXT_ACTION[order.status];
    return (
      <div key={order.id} style={{ background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="price" style={{ fontSize: '13px', color: 'var(--ink-500)' }}>#{order.id.slice(0, 8).toUpperCase()}</div>
            <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '2px' }}>
              {new Date(order.placedAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
            </div>
          </div>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--burgundy-700)', border: '1px solid var(--burgundy-700)', padding: '4px 10px', borderRadius: '999px' }}>
            {STATUS_LABELS[order.status]}
          </span>
        </div>

        <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--ink-700)' }}>
          {order.items.map((item, idx) => (
            <div key={idx}>{item.productName} — {item.size}/{item.color} × {item.quantity}</div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
          <span className="price" style={{ fontWeight: 700 }}>₦{Number(order.total).toLocaleString()}</span>
          {next && (
            <button
              onClick={() => handleAdvance(order.id, next.action)}
              disabled={busyId === order.id}
              style={{ background: 'var(--burgundy-700)', color: 'var(--milk-100)', border: 'none', padding: '9px 18px', borderRadius: 'var(--radius-sm)', fontSize: '13px', fontWeight: 700 }}
            >
              {busyId === order.id ? 'Updating…' : next.label}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div>
      <h1 style={{ fontSize: '28px', marginBottom: '4px' }}>Orders</h1>
      <p style={{ color: 'var(--ink-500)', fontSize: '14px', marginBottom: '32px' }}>What needs your attention right now.</p>

      {loading ? (
        <p style={{ color: 'var(--ink-500)' }}>Loading…</p>
      ) : (
        <>
          <h3 style={{ fontSize: '15px', color: 'var(--burgundy-700)', marginBottom: '14px' }}>
            Needs Attention {needsAttention.length > 0 && `(${needsAttention.length})`}
          </h3>
          {needsAttention.length === 0 ? (
            <p style={{ color: 'var(--ink-500)', fontSize: '14px', marginBottom: '32px' }}>All caught up — nothing pending right now.</p>
          ) : (
            <div style={{ marginBottom: '40px' }}>{needsAttention.map(renderOrder)}</div>
          )}

          <h3 style={{ fontSize: '15px', color: 'var(--ink-500)', marginBottom: '14px' }}>All Other Orders</h3>
          {rest.length === 0 ? <p style={{ color: 'var(--ink-500)', fontSize: '14px' }}>Nothing here yet.</p> : rest.map(renderOrder)}
        </>
      )}
    </div>
  );
}
