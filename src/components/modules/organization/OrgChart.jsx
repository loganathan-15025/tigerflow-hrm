import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Building, MapPin, Search, ZoomIn, ZoomOut, ChevronDown, ChevronRight, User } from 'lucide-react';

export function OrgChart() {
  const { employees, navigateTo } = useApp();
  const [zoomLevel, setZoomLevel] = useState(100);
  const [collapsedNodes, setCollapsedNodes] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const toggleCollapse = (id) => {
    const newSet = new Set(collapsedNodes);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setCollapsedNodes(newSet);
  };

  // Hierarchy Tree structure
  const orgTree = {
    id: 'NST-0001',
    name: 'Rajesh V.',
    title: 'Chief Executive Officer (CEO)',
    dept: 'Executive',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    children: [
      {
        id: 'NST-0101',
        name: 'Priya Sharma',
        title: 'VP of Engineering & Product',
        dept: 'Engineering',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        children: [
          { id: 'NST-0102', name: 'Arun Kumar', title: 'Lead Product Designer', dept: 'Design', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
          { id: 'NST-0103', name: 'Karthik Raj', title: 'Senior Frontend Engineer', dept: 'Engineering', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
          { id: 'NST-0106', name: 'Ananya Iyer', title: 'Backend Architect', dept: 'Engineering', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' }
        ]
      },
      {
        id: 'NST-0104',
        name: 'Meera Nair',
        title: 'Head of Human Resources',
        dept: 'HR',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        children: [
          { id: 'NST-0105', name: 'Rahul Verma', title: 'Payroll Lead', dept: 'Finance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
          { id: 'NST-0108', name: 'Divya Krishnan', title: 'Talent Acquisition Manager', dept: 'HR', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80' }
        ]
      }
    ]
  };

  const renderNode = (node) => {
    const isCollapsed = collapsedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const isMatch = searchQuery && node.name.toLowerCase().includes(searchQuery.toLowerCase());

    return (
      <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Node Card */}
        <div
          onClick={() => navigateTo('employees', 'profile', node.id)}
          className="pf-card"
          style={{
            minWidth: '220px',
            padding: '0.85rem',
            textAlign: 'center',
            cursor: 'pointer',
            border: isMatch ? '2px solid var(--primary-600)' : '1px solid var(--border-color)',
            boxShadow: isMatch ? '0 0 10px rgba(37,99,235,0.3)' : 'var(--shadow-sm)'
          }}
        >
          <div className="pf-avatar pf-avatar-md" style={{ margin: '0 auto 0.5rem' }}>
            <img src={node.avatar} alt={node.name} />
          </div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{node.name}</div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-600)' }}>{node.title}</div>
          <Badge status={node.dept} style={{ marginTop: '0.35rem' }} />

          {hasChildren && (
            <button
              onClick={(e) => { e.stopPropagation(); toggleCollapse(node.id); }}
              style={{
                marginTop: '0.5rem',
                background: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-color)',
                borderRadius: '50%',
                width: 22,
                height: 22,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--slate-500)'
              }}
            >
              {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
            </button>
          )}
        </div>

        {/* Children Render */}
        {hasChildren && !isCollapsed && (
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', position: 'relative' }}>
            {node.children.map(child => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Controls Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>Organisation Chart</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Interactive reporting hierarchy and team structure for Northstar Technologies.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 9, color: 'var(--slate-400)' }} />
            <input
              type="text"
              className="pf-input"
              placeholder="Search org chart..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '2.2rem', width: '200px' }}
            />
          </div>

          <Button variant="outline" size="sm" icon={ZoomOut} onClick={() => setZoomLevel(prev => Math.max(prev - 10, 60))}>Zoom -</Button>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{zoomLevel}%</span>
          <Button variant="outline" size="sm" icon={ZoomIn} onClick={() => setZoomLevel(prev => Math.min(prev + 10, 140))}>Zoom +</Button>
        </div>
      </div>

      {/* Org Chart Render Canvas */}
      <div className="pf-card" style={{ overflowX: 'auto', padding: '2.5rem', display: 'flex', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s ease' }}>
          {renderNode(orgTree)}
        </div>
      </div>
    </div>
  );
}
