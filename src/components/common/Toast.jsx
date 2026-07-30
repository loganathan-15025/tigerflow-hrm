import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 2000,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      maxWidth: '380px',
      width: '100%'
    }}>
      {toasts.map((toast) => {
        let Icon = Info;
        let borderColor = 'var(--primary-500)';

        if (toast.type === 'success') {
          Icon = CheckCircle2;
          borderColor = 'var(--emerald-600)';
        } else if (toast.type === 'error') {
          Icon = XCircle;
          borderColor = 'var(--rose-600)';
        } else if (toast.type === 'warning') {
          Icon = AlertCircle;
          borderColor = 'var(--amber-600)';
        }

        return (
          <div
            key={toast.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              padding: '0.85rem 1rem',
              backgroundColor: 'var(--bg-surface)',
              borderLeft: `4px solid ${borderColor}`,
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              borderTop: '1px solid var(--border-color)',
              borderRight: '1px solid var(--border-color)',
              borderBottom: '1px solid var(--border-color)',
              animation: 'slideLeft 0.2s ease-out'
            }}
          >
            <Icon size={18} style={{ color: borderColor, marginTop: 2, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              {toast.title && <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{toast.title}</div>}
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{toast.message}</div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--slate-400)' }}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
