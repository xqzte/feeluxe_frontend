export default function Button({ variant = 'primary', size = 'md', children, style, ...props }) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    borderRadius: 'var(--radius-sm)',
    border: '1px solid transparent',
    transition: 'background-color 150ms ease, color 150ms ease, border-color 150ms ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    letterSpacing: '0.01em',
  };

  const sizes = {
    sm: { padding: '8px 16px', fontSize: '13px' },
    md: { padding: '12px 24px', fontSize: '14px' },
    lg: { padding: '16px 32px', fontSize: '15px' },
  };

  const variants = {
    primary: {
      background: 'var(--burgundy-700)',
      color: 'var(--milk-100)',
      borderColor: 'var(--burgundy-700)',
    },
    gold: {
      background: 'var(--gold-500)',
      color: 'var(--ink-900)',
      borderColor: 'var(--gold-500)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--ink-900)',
      borderColor: 'var(--ink-900)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--burgundy-700)',
      borderColor: 'transparent',
    },
    danger: {
      background: 'transparent',
      color: 'var(--error)',
      borderColor: 'var(--error)',
    },
  };

  return (
    <button
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (variant === 'primary') e.currentTarget.style.background = 'var(--burgundy-500)';
        if (variant === 'outline') {
          e.currentTarget.style.background = 'var(--ink-900)';
          e.currentTarget.style.color = 'var(--milk-100)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') e.currentTarget.style.background = 'var(--burgundy-700)';
        if (variant === 'outline') {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--ink-900)';
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
