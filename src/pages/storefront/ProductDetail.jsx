import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug } from '../../api/products';
import { useCart } from '../../context/CartContext';
import Button from '../../components/Button';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const { addItem } = useCart();

  useEffect(() => {
    getProductBySlug(slug)
      .then((p) => {
        setProduct(p);
        const sizes = [...new Set(p.variants.map((v) => v.size))];
        const colors = [...new Set(p.variants.map((v) => v.color))];
        if (sizes.length) setSelectedSize(sizes[0]);
        if (colors.length) setSelectedColor(colors[0]);
      })
      .catch(() => setError('Product not found.'));
  }, [slug]);

  if (error) return <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>{error}</div>;
  if (!product) return <div className="container" style={{ padding: '80px 24px' }}>Loading…</div>;

  const sizes = [...new Set(product.variants.map((v) => v.size))];
  const colors = [...new Set(product.variants.map((v) => v.color))];
  const activeVariant = product.variants.find((v) => v.size === selectedSize && v.color === selectedColor);
  const inStock = activeVariant?.stockQuantity > 0;
  const image = product.images?.[0]?.url;

  const handleAddToCart = () => {
    if (!activeVariant || !inStock) return;
    addItem(product, selectedSize, selectedColor, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container" style={{ padding: '48px 24px 96px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
      <div style={{ aspectRatio: '3/4', background: 'var(--milk-200)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        {image ? (
          <img src={image} alt={product.images[0].altText || product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--ink-300)' }}>
            FeeLuxe
          </div>
        )}
      </div>

      <div>
        <Link to="/shop" style={{ fontSize: '13px', color: 'var(--ink-500)' }}>← Back to shop</Link>
        <h1 style={{ fontSize: '32px', marginTop: '16px' }}>{product.name}</h1>
        <div className="price" style={{ fontSize: '20px', marginTop: '12px' }}>
          ₦{Number(product.price).toLocaleString()}
          {product.compareAtPrice && (
            <span style={{ marginLeft: '10px', fontSize: '15px', color: 'var(--ink-300)', textDecoration: 'line-through' }}>
              ₦{Number(product.compareAtPrice).toLocaleString()}
            </span>
          )}
        </div>

        <p style={{ marginTop: '20px', color: 'var(--ink-700)', lineHeight: 1.7 }}>{product.description}</p>

        <hr className="stitch-line" style={{ margin: '28px 0' }} />

        {colors.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>Color</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${selectedColor === c ? 'var(--burgundy-700)' : 'var(--milk-200)'}`,
                    background: selectedColor === c ? 'var(--burgundy-100)' : 'transparent',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {sizes.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>Size</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${selectedSize === s ? 'var(--burgundy-700)' : 'var(--milk-200)'}`,
                    background: selectedSize === s ? 'var(--burgundy-100)' : 'transparent',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {!inStock && activeVariant && (
          <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '16px' }}>Out of stock in this size/color.</p>
        )}

        <Button variant="primary" size="lg" onClick={handleAddToCart} disabled={!inStock} style={{ width: '100%', opacity: inStock ? 1 : 0.5 }}>
          {added ? 'Added ✓' : inStock ? 'Add to Bag' : 'Out of Stock'}
        </Button>
      </div>
    </div>
  );
}
