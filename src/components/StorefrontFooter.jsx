import Logo from './Logo';

export default function StorefrontFooter() {
  return (
    <footer style={{ background: 'var(--ink-900)', color: 'var(--milk-200)', marginTop: '96px' }}>
      <hr className="stitch-line stitch-line--dark" />
      <div
        className="container"
        style={{
          padding: '56px 24px 40px',
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr',
          gap: '48px',
        }}
      >
        <div>
          <Logo variant="light" size="lg" />
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--ink-300)', maxWidth: '320px' }}>
            Contemporary clothing, made to be noticed. Designed and shipped from Lagos, Nigeria.
          </p>
        </div>
        <div>
          <h4 style={{ color: 'var(--gold-300)', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Shop
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
            <a href="/shop">All Products</a>
            <a href="/shop?category=new">New In</a>
          </div>
        </div>
        <div>
          <h4 style={{ color: 'var(--gold-300)', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Support
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
            <a href="/account/orders">Track an Order</a>
            <a href="mailto:hello@feeluxe.example">Contact</a>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(250,245,235,0.1)', padding: '20px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--ink-300)' }}>
        © {new Date().getFullYear()} FeeLuxe. All rights reserved.
      </div>
    </footer>
  );
}
