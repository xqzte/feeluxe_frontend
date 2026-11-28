import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/admin', label: 'Orders', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/promotions', label: 'Promotions' },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '260px 1fr' }}>
      <aside style={{ background: 'var(--burgundy-900)', color: 'var(--milk-100)', padding: '28px 20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '8px' }}>
          <Logo variant="light" />
        </div>
        <div style={{ fontSize: '12px', color: 'var(--gold-300)', marginBottom: '32px' }}>Admin Dashboard</div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={({ isActive }) => ({
                padding: '11px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '14px',
                fontWeight: 600,
                background: isActive ? 'rgba(201,162,39,0.16)' : 'transparent',
                color: isActive ? 'var(--gold-300)' : 'var(--milk-200)',
                borderLeft: isActive ? '2px solid var(--gold-500)' : '2px solid transparent',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ borderTop: '1px solid rgba(250,245,235,0.12)', paddingTop: '16px', marginTop: '16px' }}>
          <div style={{ fontSize: '13px', color: 'var(--ink-300)', marginBottom: '10px' }}>{user?.email}</div>
          <button
            onClick={handleLogout}
            style={{ background: 'none', border: 'none', color: 'var(--gold-300)', fontSize: '13px', fontWeight: 600, padding: 0 }}
          >
            Sign out
          </button>
        </div>
      </aside>

      <main style={{ background: 'var(--milk-100)', padding: '40px 48px', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}
