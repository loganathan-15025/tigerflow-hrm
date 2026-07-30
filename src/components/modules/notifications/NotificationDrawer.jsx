import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Drawer } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Bell, CheckCheck, Clock, Calendar, DollarSign, Megaphone } from 'lucide-react';

export function NotificationDrawer({ isOpen, onClose }) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const [filterCategory, setFilterCategory] = useState('ALL');

  const categories = ['ALL', 'Leave', 'Payroll', 'Attendance', 'Announcement'];

  const filtered = notifications.filter(n => {
    if (filterCategory === 'ALL') return true;
    return n.type === filterCategory;
  });

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Leave': return Calendar;
      case 'Payroll': return DollarSign;
      case 'Attendance': return Clock;
      case 'Announcement': return Megaphone;
      default: return Bell;
    }
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Notification Centre" size="md">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                style={{
                  padding: '0.25rem 0.6rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: filterCategory === cat ? 'var(--primary-600)' : 'var(--bg-surface-subtle)',
                  color: filterCategory === cat ? '#ffffff' : 'var(--text-secondary)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            icon={CheckCheck}
            onClick={markAllNotificationsRead}
          >
            Mark all read
          </Button>
        </div>

        {/* Notifications Items List */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.length > 0 ? (
            filtered.map((item) => {
              const Icon = getCategoryIcon(item.type);
              return (
                <div
                  key={item.id}
                  onClick={() => markNotificationRead(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: item.read ? 'var(--bg-surface)' : 'var(--primary-50)',
                    border: '1px solid',
                    borderColor: item.read ? 'var(--border-color)' : 'var(--primary-200)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <div style={{
                    width: 34,
                    height: 34,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: item.read ? 'var(--bg-surface-subtle)' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-600)',
                    flexShrink: 0
                  }}>
                    <Icon size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                        {item.title}
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--slate-400)' }}>{item.time}</span>
                    </div>
                    <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                      {item.desc}
                    </div>
                    <Badge status={item.type} />
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
              No notifications in this category.
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}
