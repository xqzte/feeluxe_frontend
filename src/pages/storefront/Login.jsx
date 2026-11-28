import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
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

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(email, password);
      const redirectTo = location.state?.from || (result.role === 'ADMIN' ? '/admin' : '/');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '80px 24px', maxWidth: '400px' }}>
      <div style={{ marginBottom: '32px' }}><Logo size="lg" /></div>
      <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <input style={inputStyle} type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={inputStyle} type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p style={{ color: 'var(--error)', fontSize: '13px', marginBottom: '14px' }}>{error}</p>}
        <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ width: '100%' }}>
          {submitting ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
      <p style={{ fontSize: '13px', marginTop: '20px', color: 'var(--ink-500)' }}>
        New to FeeLuxe? <Link to="/register" style={{ color: 'var(--burgundy-700)', fontWeight: 600 }}>Create an account</Link>
      </p>
    </div>
  );
}
