import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import Logo from '../../components/Logo';

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  border: '1px solid var(--milk-200)',
  borderRadius: 'var(--radius-sm)',
  fontSize: '14px',
  marginBottom: '14px',
};

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(email, password, fullName);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.violations?.[0]?.message || err.message || 'Could not create your account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '80px 24px', maxWidth: '400px' }}>
      <div style={{ marginBottom: '32px' }}><Logo size="lg" /></div>
      <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>Create Account</h1>
      <p style={{ fontSize: '13px', color: 'var(--ink-500)', marginBottom: '24px' }}>
        At least 10 characters, with upper &amp; lower case letters and a number.
      </p>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} placeholder="Full name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <input style={inputStyle} type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={inputStyle} type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '14px' }}>{error}</p>}
        <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%' }}>
          {submitting ? 'Creating account…' : 'Create Account'}
        </Button>
      </form>
      <p style={{ fontSize: '13px', marginTop: '20px', color: 'var(--ink-500)' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--burgundy-700)', fontWeight: 600 }}>Sign in</Link>
      </p>
    </div>
  );
}
