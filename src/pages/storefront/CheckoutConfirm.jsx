import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { verifyPayment } from '../../api/payments';
import Button from '../../components/Button';

export default function CheckoutConfirm() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get('reference') || searchParams.get('trxref');
  const [status, setStatus] = useState('checking'); // checking | success | failed

  useEffect(() => {
    if (!reference) {
      setStatus('failed');
      return;
    }
    verifyPayment(reference)
      .then(() => setStatus('success'))
      .catch(() => setStatus('failed'));
  }, [reference]);

  return (
    <div className="container" style={{ padding: '96px 24px', textAlign: 'center', maxWidth: '480px' }}>
      {status === 'checking' && (
        <>
          <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>Confirming your payment…</h1>
          <p style={{ color: 'var(--ink-500)' }}>This only takes a moment.</p>
        </>
      )}
      {status === 'success' && (
        <>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
          <h1 style={{ fontSize: '26px', marginBottom: '12px' }}>Payment confirmed</h1>
          <p style={{ color: 'var(--ink-500)', marginBottom: '28px' }}>
            Thank you for shopping with FeeLuxe — your order is being prepared.
          </p>
          <Link to="/account/orders"><Button variant="primary">View My Orders</Button></Link>
        </>
      )}
      {status === 'failed' && (
        <>
          <h1 style={{ fontSize: '24px', marginBottom: '12px', color: 'var(--error)' }}>We couldn't confirm this payment</h1>
          <p style={{ color: 'var(--ink-500)', marginBottom: '28px' }}>
            If an amount was deducted, it will be refunded automatically. Contact us if you don't see a refund within a few days.
          </p>
          <Link to="/shop"><Button variant="outline">Back to Shop</Button></Link>
        </>
      )}
    </div>
  );
}
