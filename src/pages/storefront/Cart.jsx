import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } });
  };

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '12px' }}>Your bag is empty</h1>
        <p style={{ color: 'var(--ink-500)', marginBottom: '28px' }}>Find something you'll love.</p>
        <Link to="/shop">
          <Button variant="primary">Shop the Collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px 96px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '48px' }}>
      <div>
        <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Your Bag</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {items.map((item) => (
            <div key={item.key} style={{ display: 'flex', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid var(--milk-200)' }}>
              <div style={{ width: '84px', height: '108px', background: 'var(--milk-200)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', flexShrink: 0 }}>
                {item.image && <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>{item.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--ink-500)', marginTop: '4px' }}>{item.color} · {item.size}</div>
                <div className="price" style={{ fontSize: '14px', marginTop: '8px' }}>₦{Number(item.unitPrice).toLocaleString()}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <button onClick={() => updateQuantity(item.key, item.quantity - 1)} style={{ width: '28px', height: '28px', border: '1px solid var(--milk-200)', background: 'none' }}>−</button>
                  <span style={{ fontSize: '14px', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.key, item.quantity + 1)} style={{ width: '28px', height: '28px', border: '1px solid var(--milk-200)', background: 'none' }}>+</button>
                  <button onClick={() => removeItem(item.key)} style={{ background: 'none', border: 'none', color: 'var(--error)', fontSize: '13px', marginLeft: '12px' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-md)', padding: '24px' }}>
          <h3 style={{ fontSize: '17px', marginBottom: '16px' }}>Order Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '10px' }}>
            <span>Subtotal</span>
            <span className="price">₦{subtotal.toLocaleString()}</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--ink-500)', marginBottom: '20px' }}>Shipping and any promo code applied at checkout.</p>
          <Button variant="primary" size="lg" onClick={handleCheckout} style={{ width: '100%' }}>
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
