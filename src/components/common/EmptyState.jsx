import React from 'react';
import { Inbox } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  title = "No data available",
  description = "There are no records matching your criteria yet.",
  icon: Icon = Inbox,
  actionLabel,
  onAction
}) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1.5rem',
      textAlign: 'center',
      backgroundColor: 'var(--bg-surface)',
      borderRadius: 'var(--radius-lg)',
      border: '1px border-dashed var(--border-color)'
    }}>
      <div style={{
        width: 56,
        height: 56,
        borderRadius: 'var(--radius-full)',
        backgroundColor: 'var(--bg-surface-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--slate-400)',
        marginBottom: '1rem'
      }}>
        <Icon size={28} />
      </div>
      <h4 style={{ marginBottom: '0.35rem', color: 'var(--text-primary)' }}>{title}</h4>
      <p style={{ maxWidth: 400, fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: actionLabel ? '1.25rem' : '0' }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
