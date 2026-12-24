import React from 'react';

const variants = new Set(['primary', 'secondary', 'ghost', 'danger']);
export function Button({ variant = 'primary', size = 'md', loading = false,
  disabled = false, type = 'button', className = '', children, ...props }) {
  if (!variants.has(variant)) throw new Error(`Unsupported button variant: ${variant}`);
  return <button {...props} type={type}
    className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`.trim()}
    disabled={disabled || loading} aria-busy={loading || undefined}>
    {loading && <span className="spinner" aria-hidden="true" />}
    {children}
  </button>;
}

export function FeedbackState({ kind = 'empty', title, description, action }) {
  const role = kind === 'error' ? 'alert' : 'status';
  return <section className={`state state--${kind}`} role={role}>
    <div className="state__icon" aria-hidden="true">{kind === 'error' ? '!' : '⌕'}</div>
    <h3>{title}</h3><p>{description}</p>{action && <div className="state-actions">{action}</div>}
  </section>;
}
