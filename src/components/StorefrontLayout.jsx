import { Outlet } from 'react-router-dom';
import StorefrontHeader from './StorefrontHeader';
import StorefrontFooter from './StorefrontFooter';

export default function StorefrontLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--milk-100)' }}>
      <StorefrontHeader />
      <main style={{ flex: 1, background: 'var(--milk-100)' }}>
        <Outlet />
      </main>
      <StorefrontFooter />
    </div>
  );
}