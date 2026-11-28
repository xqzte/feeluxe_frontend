import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  createProduct, updateProduct, addVariant, publishProduct, listAllProductsAdmin,
} from '../../api/products';
import { listCategories } from '../../api/categories';
import { uploadImage } from '../../api/media';
import { api } from '../../api/client';
import Button from '../../components/Button';

const inputStyle = {
  width: '100%', padding: '11px 14px', border: '1px solid var(--milk-200)',
  borderRadius: 'var(--radius-sm)', fontSize: '14px', marginBottom: '14px',
};

export default function AdminProductForm() {
  const { productId } = useParams();
  const isNew = productId === 'new';
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', compareAtPrice: '', categoryId: '' });
  const [variantForm, setVariantForm] = useState({ sku: '', size: '', color: '', stockQuantity: '' });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (isNew) return;
    // Admin detail fetch reuses the admin list-all endpoint filtered by id,
    // since there's no dedicated GET /admin/products/{id} route wired up yet.
    listAllProductsAdmin().then((all) => {
      const found = all.find((p) => p.id === productId);
      if (found) {
        setProduct(found);
        setForm({
          name: found.name, description: found.description || '',
          price: found.price, compareAtPrice: found.compareAtPrice || '',
          categoryId: found.categoryId,
        });
      }
    });
  }, [productId, isNew]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
        categoryId: form.categoryId,
      };
      if (isNew) {
        const created = await createProduct(payload);
        navigate(`/admin/products/${created.id}`, { replace: true });
      } else {
        const updated = await updateProduct(productId, payload);
        setProduct(updated);
      }
    } catch (err) {
      setError(err.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddVariant = async (e) => {
    e.preventDefault();
    const updated = await addVariant(productId, {
      sku: variantForm.sku, size: variantForm.size, color: variantForm.color,
      stockQuantity: Number(variantForm.stockQuantity),
    });
    setProduct(updated);
    setVariantForm({ sku: '', size: '', color: '', stockQuantity: '' });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      const updated = await api.post(`/api/catalog/products/${productId}/images`, {
        url, altText: form.name, makePrimary: product.images.length === 0,
      });
      setProduct(updated);
    } catch (err) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handlePublish = async () => {
    try {
      const updated = await publishProduct(productId);
      setProduct(updated);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '640px' }}>
      <button onClick={() => navigate('/admin/products')} style={{ background: 'none', border: 'none', fontSize: '13px', color: 'var(--ink-500)', marginBottom: '16px' }}>
        ← Back to products
      </button>
      <h1 style={{ fontSize: '26px', marginBottom: '24px' }}>{isNew ? 'New Product' : 'Edit Product'}</h1>

      <form onSubmit={handleSave}>
        <input style={inputStyle} placeholder="Product name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea style={{ ...inputStyle, minHeight: '90px', fontFamily: 'inherit' }} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <input style={inputStyle} type="number" step="0.01" placeholder="Price (₦)" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input style={inputStyle} type="number" step="0.01" placeholder="Compare-at price (optional)" value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
        </div>
        <select style={inputStyle} required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select category…</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '14px' }}>{error}</p>}
        <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : isNew ? 'Create Product' : 'Save Changes'}</Button>
      </form>

      {product && (
        <>
          <hr className="stitch-line" style={{ margin: '32px 0' }} />

          <h3 style={{ fontSize: '17px', marginBottom: '14px' }}>Images</h3>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
            {product.images.map((img, i) => (
              <img key={i} src={img.url} alt="" style={{ width: '72px', height: '92px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
            ))}
          </div>
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImageUpload} disabled={uploading} />
          {uploading && <p style={{ fontSize: '13px', color: 'var(--ink-500)' }}>Uploading…</p>}

          <hr className="stitch-line" style={{ margin: '32px 0' }} />

          <h3 style={{ fontSize: '17px', marginBottom: '14px' }}>Sizes / Colors / Stock</h3>
          <div style={{ marginBottom: '16px' }}>
            {product.variants.map((v, i) => (
              <div key={i} style={{ fontSize: '13px', padding: '8px 0', borderBottom: '1px solid var(--milk-200)' }}>
                {v.sku} — {v.size} / {v.color} — {v.stockQuantity} in stock
              </div>
            ))}
          </div>
          <form onSubmit={handleAddVariant} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: '10px', alignItems: 'center' }}>
            <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="SKU" required value={variantForm.sku} onChange={(e) => setVariantForm({ ...variantForm, sku: e.target.value })} />
            <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="Size (e.g. M)" required value={variantForm.size} onChange={(e) => setVariantForm({ ...variantForm, size: e.target.value })} />
            <input style={{ ...inputStyle, marginBottom: 0 }} placeholder="Color" required value={variantForm.color} onChange={(e) => setVariantForm({ ...variantForm, color: e.target.value })} />
            <input style={{ ...inputStyle, marginBottom: 0 }} type="number" placeholder="Stock" required value={variantForm.stockQuantity} onChange={(e) => setVariantForm({ ...variantForm, stockQuantity: e.target.value })} />
            <Button type="submit" variant="outline" size="sm">Add</Button>
          </form>

          <hr className="stitch-line" style={{ margin: '32px 0' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
<Button variant={product.published ? 'outline' : 'gold'} onClick={handlePublish} disabled={product.published || uploading}>              {product.published ? 'Published ✓' : 'Publish to Storefront'}
            </Button>
            {!product.published && <span style={{ fontSize: '13px', color: 'var(--ink-500)' }}>Needs at least 1 image and 1 size/color to publish.</span>}
          </div>
        </>
      )}
    </div>
  );
}
