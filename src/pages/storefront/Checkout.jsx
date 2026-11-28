import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { placeOrder } from '../../api/orders';
import { initiatePayment } from '../../api/payments';
import Button from '../../components/Button';

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  border: '1px solid var(--milk-200)',
  borderRadius: 'var(--radius-sm)',
  fontSize: '14px',
  fontFamily: 'var(--font-body)',
  marginBottom: '14px',
};

const NIGERIAN_STATES = [
  'Lagos', 'Abuja (FCT)', 'Rivers', 'Oyo', 'Kano', 'Ogun', 'Kaduna', 'Enugu', 'Delta', 'Edo', 'Other',
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    recipientName: '', phoneNumber: '', addressLine: '', city: '', state: NIGERIAN_STATES[0],
  });
  const [promoCode, setPromoCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const order = await placeOrder({
        items: items.map((i) => ({
          productId: i.productId,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
        })),
        shippingAddress: form,
        promoCode: promoCode.trim() || undefined,
      });

      const payment = await initiatePayment(order.id);
      clearCart();
      window.location.href = payment.authorizationUrl;
    } catch (err) {
      setError(err.message || 'Something went wrong placing your order. Please try again.');
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    navigate('/shop');
    return null;
  }

  return (
    <div className="container" style={{ padding: '48px 24px 96px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '48px' }}>
      <div>
        <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Checkout</h1>
        <form onSubmit={handleSubmit}>
          <h3 style={{ fontSize: '15px', marginBottom: '14px' }}>Shipping Address</h3>
          <input style={inputStyle} placeholder="Full name" required value={form.recipientName} onChange={update('recipientName')} />
          <input style={inputStyle} placeholder="Phone number" required value={form.phoneNumber} onChange={update('phoneNumber')} />
          <input style={inputStyle} placeholder="Street address" required value={form.addressLine} onChange={update('addressLine')} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="City" required value={form.city} onChange={update('city')} />
            <select style={{ ...inputStyle, marginBottom: 0 }} value={form.state} onChange={update('state')}>
              {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <h3 style={{ fontSize: '15px', margin: '24px 0 14px' }}>Promo Code (optional)</h3>
          <input style={inputStyle} placeholder="e.g. FEELUXE10" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} />

          {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '14px' }}>{error}</p>}

          <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%', marginTop: '8px' }}>
            {submitting ? 'Redirecting to payment…' : 'Pay with Paystack'}
          </Button>
        </form>
      </div>

      <div>
        <div style={{ background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-md)', padding: '24px' }}>
          <h3 style={{ fontSize: '17px', marginBottom: '16px' }}>Order Summary</h3>
          {items.map((item) => (
            <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
              <span>{item.name} ({item.size}/{item.color}) × {item.quantity}</span>
              <span className="price">₦{(item.unitPrice * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <hr className="stitch-line" style={{ margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '15px' }}>
            <span>Subtotal</span>
            <span className="price">₦{subtotal.toLocaleString()}</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--ink-500)', marginTop: '10px' }}>
            Final total (with any discount applied) is confirmed on the next screen before you pay.
          </p>
        </div>
      </div>
    </div>
  );
}
