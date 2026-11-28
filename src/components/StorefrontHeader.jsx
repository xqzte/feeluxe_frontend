import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function StorefrontHeader() {
  const { itemCount } = useCart();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'var(--milk-100)' }}>
      <div
        className="container"
        style={{
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link to="/">
          <Logo size="lg" />
        </Link>

        <nav style={{ display: 'flex', gap: '32px', fontSize: '14px', fontWeight: 600 }}>
          <Link to="/shop">Shop</Link>
          <Link to="/shop?category=new">New In</Link>
          {isAdmin && <Link to="/admin">Admin</Link>}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => navigate(user ? '/account/orders' : '/login')}
            style={{ background: 'none', border: 'none', fontSize: '14px', fontWeight: 600 }}
          >
            {user ? 'My Account' : 'Sign In'}
          </button>
          <Link
            to="/cart"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px',
              fontWeight: 600,
              padding: '8px 14px',
              border: '1px solid var(--ink-900)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            Bag {itemCount > 0 && `(${itemCount})`}
          </Link>
        </div>
      </div>
      <hr className="stitch-line" />
    </header>
  );
}
