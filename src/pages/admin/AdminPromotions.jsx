import { useEffect, useState } from 'react';
import { listPromotions, createPromotion, deactivatePromotion } from '../../api/promotions';
import Button from '../../components/Button';

const inputStyle = {
  width: '100%', padding: '11px 14px', border: '1px solid var(--milk-200)',
  borderRadius: 'var(--radius-sm)', fontSize: '14px', marginBottom: '14px',
};

export default function AdminPromotions() {
  const [promotions, setPromotions] = useState([]);
  const [form, setForm] = useState({
    code: '', type: 'PERCENTAGE_OFF', percentValue: '', fixedAmountValue: '',
    minimumSpend: '', startsAt: '', endsAt: '', maxRedemptions: '',
  });
  const [error, setError] = useState('');

  const load = () => listPromotions().then(setPromotions).catch(() => setPromotions([]));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createPromotion({
        code: form.code,
        type: form.type,
        percentValue: form.type === 'PERCENTAGE_OFF' ? Number(form.percentValue) : undefined,
        fixedAmountValue: form.type === 'FIXED_AMOUNT_OFF' ? Number(form.fixedAmountValue) : undefined,
        minimumSpend: form.minimumSpend ? Number(form.minimumSpend) : undefined,
        startsAt: new Date(form.startsAt).toISOString(),
        endsAt: new Date(form.endsAt).toISOString(),
        maxRedemptions: form.maxRedemptions ? Number(form.maxRedemptions) : undefined,
      });
      setForm({ code: '', type: 'PERCENTAGE_OFF', percentValue: '', fixedAmountValue: '', minimumSpend: '', startsAt: '', endsAt: '', maxRedemptions: '' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeactivate = async (id) => {
    await deactivatePromotion(id);
    load();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '48px' }}>
      <div>
        <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>New Promo Code</h1>
        <form onSubmit={handleCreate}>
          <input style={{ ...inputStyle, textTransform: 'uppercase' }} placeholder="CODE (e.g. FEELUXE10)" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          <select style={inputStyle} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="PERCENTAGE_OFF">Percentage off</option>
            <option value="FIXED_AMOUNT_OFF">Fixed amount off (₦)</option>
          </select>
          {form.type === 'PERCENTAGE_OFF' ? (
            <input style={inputStyle} type="number" placeholder="Percent (e.g. 15)" required value={form.percentValue} onChange={(e) => setForm({ ...form, percentValue: e.target.value })} />
          ) : (
            <input style={inputStyle} type="number" placeholder="Amount off (₦)" required value={form.fixedAmountValue} onChange={(e) => setForm({ ...form, fixedAmountValue: e.target.value })} />
          )}
          <input style={inputStyle} type="number" placeholder="Minimum spend (optional, ₦)" value={form.minimumSpend} onChange={(e) => setForm({ ...form, minimumSpend: e.target.value })} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', color: 'var(--ink-500)' }}>Starts</label>
              <input style={{ ...inputStyle, marginTop: '4px' }} type="datetime-local" required value={form.startsAt} onChange={(e) => setForm({ ...form, startsAt: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: 'var(--ink-500)' }}>Ends</label>
              <input style={{ ...inputStyle, marginTop: '4px' }} type="datetime-local" required value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })} />
            </div>
          </div>
          <input style={inputStyle} type="number" placeholder="Max redemptions (optional)" value={form.maxRedemptions} onChange={(e) => setForm({ ...form, maxRedemptions: e.target.value })} />
          {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '14px' }}>{error}</p>}
          <Button type="submit" variant="primary" style={{ width: '100%' }}>Create Promo Code</Button>
        </form>
      </div>

      <div>
        <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Active Codes</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {promotions.map((p) => (
            <div key={p.id} style={{ background: 'var(--milk-50)', border: '1px solid var(--milk-200)', borderRadius: 'var(--radius-sm)', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="price" style={{ fontWeight: 700, fontSize: '15px' }}>{p.code}</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: p.active ? 'var(--success)' : 'var(--error)' }}>
                  {p.active ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink-500)', marginTop: '6px' }}>
                {p.type === 'PERCENTAGE_OFF' ? 'Percentage off' : 'Fixed amount off'} · Used {p.timesRedeemed}{p.maxRedemptions ? ` / ${p.maxRedemptions}` : ''} times
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink-300)', marginTop: '4px' }}>
                {new Date(p.startsAt).toLocaleDateString()} – {new Date(p.endsAt).toLocaleDateString()}
              </div>
              {p.active && (
                <button onClick={() => handleDeactivate(p.id)} style={{ background: 'none', border: 'none', color: 'var(--error)', fontSize: '12px', fontWeight: 600, marginTop: '10px' }}>
                  Deactivate
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
