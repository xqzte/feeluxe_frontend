import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const image = product.images?.[0]?.url;
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link
      to={`/product/${product.slug}`}
      style={{ display: 'block', color: 'inherit' }}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '3 / 4',
          background: 'var(--milk-200)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          border: '1px solid var(--milk-200)',
        }}
      >
        {image ? (
          <img
            src={image}
            alt={product.images[0].altText || product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--ink-300)',
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
            }}
          >
            FeeLuxe
          </div>
        )}
        {hasDiscount && (
          <span
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              background: 'var(--burgundy-700)',
              color: 'var(--milk-100)',
              fontSize: '11px',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: '999px',
              letterSpacing: '0.03em',
            }}
          >
            SALE
          </span>
        )}
      </div>
      <div style={{ paddingTop: '12px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600 }}>{product.name}</div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
          <span className="price" style={{ fontSize: '14px' }}>
            ₦{Number(product.price).toLocaleString()}
          </span>
          {hasDiscount && (
            <span
              className="price"
              style={{ fontSize: '13px', color: 'var(--ink-300)', textDecoration: 'line-through' }}
            >
              ₦{Number(product.compareAtPrice).toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
