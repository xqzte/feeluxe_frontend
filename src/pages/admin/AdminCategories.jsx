import { useEffect, useState } from 'react';
import { listCategories, createCategory, deleteCategory } from '../../api/categories';
import Button from '../../components/Button';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const load = () => listCategories().then(setCategories).catch(() => setCategories([]));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createCategory(name.trim());
      setName('');
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this category? Products inside it will need reassigning.')) return;
    await deleteCategory(id);
    load();
  };

  return (
    <div style={{ maxWidth: '520px' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Categories</h1>

      <form onSubmit={handleCreate} style={{ display: 'flex', gap: '10px', marginBottom: '32px' }}>
        <input
          style={{ flex: 1, padding: '11px 14px', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-sm)', fontSize: '14px' }}
          placeholder="e.g. Dresses"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit" variant="primary">Add</Button>
      </form>
      {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '16px' }}>{error}</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {categories.map((c) => (
          <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-sm)', padding: '14px 16px' }}>
            <span style={{ fontWeight: 600, fontSize: '14px' }}>{c.name}</span>
            <button onClick={() => handleDelete(c.id)} style={{ background: 'none', border: 'none', color: 'var(--error)', fontSize: '13px', fontWeight: 600 }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
