import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import { listPublishedProducts } from '../../api/products';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listPublishedProducts(0, 8)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ background: 'var(--milk-100)' }}>
      {/* Hero */}
      <section style={{ background: 'var(--ink-900)', color: 'var(--milk-100)' }}>
        <div
          className="container"
          style={{
            padding: '120px 24px 96px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            maxWidth: '760px',
          }}
        >
          <span style={{ color: 'var(--gold-300)', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
            New Collection
          </span>
          <h1
            style={{
              fontSize: 'clamp(40px, 6vw, 68px)',
              lineHeight: 1.05,
              marginTop: '20px',
              fontWeight: 500,
            }}
          >
            Wear the <span style={{ fontStyle: 'italic', color: 'var(--gold-300)' }}>statement</span>.
          </h1>
          <p style={{ marginTop: '20px', fontSize: '17px', color: 'var(--ink-300)', maxWidth: '480px' }}>
            Contemporary clothing cut for confidence. Every piece finished by hand, made to be noticed.
          </p>
          <Link
            to="/shop"
            style={{
              marginTop: '36px',
              background: 'var(--gold-500)',
              color: 'var(--ink-900)',
              padding: '16px 32px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '0.02em',
            }}
          >
            Shop the Collection
          </Link>
        </div>
        <hr className="stitch-line stitch-line--dark" />
      </section>

      {/* Featured products */}
      <section className="container" style={{ padding: '72px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px' }}>Featured Pieces</h2>
          <Link to="/shop" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--burgundy-700)' }}>
            View all →
          </Link>
        </div>

        {loading ? (
          <p style={{ color: 'var(--ink-500)' }}>Loading products…</p>
        ) : products.length === 0 ? (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--ink-500)', border: '1px dashed var(--milk-200)', borderRadius: 'var(--radius-md)' }}>
            No products published yet. Add some from the admin dashboard.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
              gap: '28px',
            }}
          >
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
