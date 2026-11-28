import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listAllProductsAdmin, publishProduct, unpublishProduct, deleteProduct } from '../../api/products';
import Button from '../../components/Button';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    listAllProductsAdmin().then(setProducts).catch(() => setProducts([])).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const togglePublish = async (product) => {
    try {
      if (product.published) await unpublishProduct(product.id);
      else await publishProduct(product.id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (product) => {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    await deleteProduct(product.id);
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px' }}>Products</h1>
          <p style={{ color: 'var(--ink-500)', fontSize: '14px' }}>{products.length} total</p>
        </div>
        <Link to="/admin/products/new"><Button variant="primary">+ New Product</Button></Link>
      </div>

      {loading ? (
        <p style={{ color: 'var(--ink-500)' }}>Loading…</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {products.map((p) => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <div style={{ width: '56px', height: '72px', background: 'var(--milk-200)', borderRadius: 'var(--radius-sm)', overflow: 'hidden', flexShrink: 0 }}>
                {p.images?.[0]?.url && <img src={p.images[0].url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>{p.name}</div>
                <div style={{ fontSize: '13px', color: 'var(--ink-500)' }}>{p.categoryName} · Stock: {p.totalStock}</div>
              </div>
              <span className="price" style={{ fontSize: '14px' }}>₦{Number(p.price).toLocaleString()}</span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: p.published ? 'rgba(47,107,63,0.12)' : 'rgba(163,40,60,0.1)',
                  color: p.published ? 'var(--success)' : 'var(--error)',
                }}
              >
                {p.published ? 'LIVE' : 'DRAFT'}
              </span>
              <Link to={`/admin/products/${p.id}`} style={{ fontSize: '13px', fontWeight: 600, color: 'var(--burgundy-700)' }}>Edit</Link>
              <button onClick={() => togglePublish(p)} style={{ background: 'none', border: 'none', fontSize: '13px', fontWeight: 600, color: 'var(--ink-700)' }}>
                {p.published ? 'Unpublish' : 'Publish'}
              </button>
              <button onClick={() => handleDelete(p)} style={{ background: 'none', border: 'none', fontSize: '13px', fontWeight: 600, color: 'var(--error)' }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
