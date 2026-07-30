import React from 'react';

export function Badge({ status, variant, children, icon: Icon }) {
  const norm = (status || children || '').toString().toLowerCase().replace(/\s+/g, '-');

  let badgeClass = 'pf-badge-slate';

  if (['active', 'approved', 'present', 'paid', 'verified', 'completed', 'on-track', 'success', 'hired'].includes(norm)) {
    badgeClass = 'pf-badge-emerald';
  } else if (['pending', 'under-review', 'warning', 'screening', 'interview', 'needs-attention', 'probation'].includes(norm)) {
    badgeClass = 'pf-badge-amber';
  } else if (['rejected', 'absent', 'expired', 'exit', 'danger', 'inactive', 'missing-punch'].includes(norm)) {
    badgeClass = 'pf-badge-rose';
  } else if (['on-leave', 'draft', 'leave', 'casual-leave', 'sick-leave', 'earned-leave', 'offer'].includes(norm)) {
    badgeClass = 'pf-badge-violet';
  } else if (['remote', 'comp-off', 'info'].includes(norm)) {
    badgeClass = 'pf-badge-cyan';
  }

  if (variant) {
    badgeClass = `pf-badge-${variant}`;
  }

  return (
    <span className={`pf-badge ${badgeClass}`}>
      {Icon && <Icon size={12} />}
      {children || status}
    </span>
  );
}
