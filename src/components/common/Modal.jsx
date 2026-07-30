import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClass = size === 'lg' ? 'pf-modal-content-lg' : size === 'xl' ? 'pf-modal-content-xl' : '';

  return (
    <div className="pf-modal-overlay" onClick={onClose}>
      <div className={`pf-modal-content ${sizeClass}`} onClick={(e) => e.stopPropagation()}>
        <div className="pf-modal-header">
          <h3>{title}</h3>
          <button className="pf-btn pf-btn-ghost pf-btn-sm" onClick={onClose} style={{ padding: '4px' }}>
            <X size={18} />
          </button>
        </div>
        <div className="pf-modal-body">
          {children}
        </div>
        {footer && <div className="pf-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function Drawer({ isOpen, onClose, title, children, footer, size = 'md' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClass = size === 'lg' ? 'pf-drawer-content-lg' : '';

  return (
    <div className="pf-drawer-overlay" onClick={onClose}>
      <div className={`pf-drawer-content ${sizeClass}`} onClick={(e) => e.stopPropagation()}>
        <div className="pf-modal-header">
          <h3>{title}</h3>
          <button className="pf-btn pf-btn-ghost pf-btn-sm" onClick={onClose} style={{ padding: '4px' }}>
            <X size={18} />
          </button>
        </div>
        <div className="pf-modal-body" style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </div>
        {footer && <div className="pf-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
