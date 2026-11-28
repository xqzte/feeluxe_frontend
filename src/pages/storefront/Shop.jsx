import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import { listPublishedProducts, listProductsByCategory, searchProducts } from '../../api/products';
import { listCategories } from '../../api/categories';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('categoryId');
  const query = searchParams.get('q');

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetcher = query
      ? searchProducts(query)
      : categoryId
      ? listProductsByCategory(categoryId)
      : listPublishedProducts();

    fetcher
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [categoryId, query]);

  return (
    <div
      className="container"
      style={{
        minHeight: 'calc(100vh - var(--header-height))',
        padding: '48px 24px 96px',
        background: '#510400',
        color: 'var(--milk-100)',
      }}
    >
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Shop</h1>
      <hr className="stitch-line" style={{ marginBottom: '32px', maxWidth: '120px' }} />

      <div style={{ display: 'flex', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <a
          href="/shop"
          style={{
            fontSize: '13px',
            fontWeight: 600,
            padding: '8px 16px',
            borderRadius: '999px',
            border: '1px solid var(--ink-900)',
            background: !categoryId ? 'var(--ink-900)' : 'transparent',
            color: !categoryId ? 'var(--milk-100)' : 'var(--ink-900)',
          }}
        >
          All
        </a>
        {categories.map((c) => (
          <a
            key={c.id}
            href={`/shop?categoryId=${c.id}`}
            style={{
              fontSize: '13px',
              fontWeight: 600,
              padding: '8px 16px',
              borderRadius: '999px',
              border: '1px solid var(--ink-900)',
              background: categoryId === c.id ? 'var(--ink-900)' : 'transparent',
              color: categoryId === c.id ? 'var(--milk-100)' : 'var(--ink-900)',
            }}
          >
            {c.name}
          </a>
        ))}
      </div>

      {loading ? (
        <p style={{ color: 'var(--ink-500)' }}>Loading…</p>
      ) : products.length === 0 ? (
        <div style={{ padding: '48px', textAlign: 'center', color: 'var(--ink-500)', border: '1px dashed var(--milk-200)', borderRadius: 'var(--radius-md)' }}>
          No products found.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '28px' }}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
