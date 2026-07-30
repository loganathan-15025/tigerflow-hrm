import React from 'react';

export function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="pf-tabs">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={`pf-tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {Icon && <Icon size={16} />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="pf-badge pf-badge-slate" style={{ fontSize: '11px', padding: '1px 6px' }}>
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
