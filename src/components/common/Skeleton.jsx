import React from 'react';

export function Skeleton({ width = '100%', height = '20px', borderRadius = '4px', className = '' }) {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: 'var(--slate-200)',
        opacity: 0.7,
        animation: 'pulse 1.5s infinite ease-in-out'
      }}
    />
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="pf-table-container">
      <table className="pf-table">
        <thead>
          <tr>
            <th><Skeleton height="14px" width="80px" /></th>
            <th><Skeleton height="14px" width="120px" /></th>
            <th><Skeleton height="14px" width="100px" /></th>
            <th><Skeleton height="14px" width="90px" /></th>
            <th><Skeleton height="14px" width="60px" /></th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              <td><Skeleton height="16px" width="100px" /></td>
              <td><Skeleton height="16px" width="150px" /></td>
              <td><Skeleton height="16px" width="110px" /></td>
              <td><Skeleton height="16px" width="90px" /></td>
              <td><Skeleton height="16px" width="50px" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
