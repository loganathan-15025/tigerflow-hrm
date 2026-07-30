import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Columns, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { EmptyState } from './EmptyState';

export function DataTable({
  columns,
  data,
  searchPlaceholder = "Search records...",
  searchField = "name",
  filterOptions = [], // [{ key: 'department', label: 'Department', options: ['Engineering', 'Design'] }]
  onRowClick,
  bulkActions = [], // [{ label: 'Export Selected', onClick: (selectedRows) => {} }]
  actionButton
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedRowIds, setSelectedRowIds] = useState(new Set());
  const [hiddenColumnKeys, setHiddenColumnKeys] = useState(new Set());
  const [showColumnPicker, setShowColumnPicker] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Filter & Search
  const filteredData = useMemo(() => {
    return data.filter(row => {
      // Search check
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesSearch = Object.values(row).some(val =>
          val && val.toString().toLowerCase().includes(query)
        );
        if (!matchesSearch) return false;
      }
      // Dropdown filter check
      for (const [key, filterVal] of Object.entries(activeFilters)) {
        if (filterVal && filterVal !== 'ALL') {
          if (row[key] !== filterVal) return false;
        }
      }
      return true;
    });
  }, [data, searchTerm, activeFilters]);

  // Sort
  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    return [...filteredData].sort((a, b) => {
      let valA = a[sortColumn] || '';
      let valB = b[sortColumn] || '';
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage]);

  const handleSort = (key) => {
    if (sortColumn === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(key);
      setSortDirection('asc');
    }
  };

  const toggleSelectAll = () => {
    if (selectedRowIds.size === paginatedData.length) {
      setSelectedRowIds(new Set());
    } else {
      const newSet = new Set(paginatedData.map(r => r.id));
      setSelectedRowIds(newSet);
    }
  };

  const toggleSelectRow = (id) => {
    const newSet = new Set(selectedRowIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedRowIds(newSet);
  };

  const toggleColumnVisibility = (key) => {
    const newSet = new Set(hiddenColumnKeys);
    if (newSet.has(key)) newSet.delete(key);
    else newSet.add(key);
    setHiddenColumnKeys(newSet);
  };

  const visibleColumns = columns.filter(col => !hiddenColumnKeys.has(col.key));

  return (
    <div className="pf-card" style={{ padding: 0 }}>
      {/* Control Header */}
      <div style={{
        padding: '1rem 1.25rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-color)'
      }}>
        {/* Left: Search & Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', flex: 1 }}>
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <Search size={16} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--slate-400)' }} />
            <input
              type="text"
              className="pf-input"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              style={{ paddingLeft: '2.2rem' }}
            />
          </div>

          {filterOptions.map(f => (
            <select
              key={f.key}
              className="pf-select"
              style={{ width: 'auto', minWidth: '130px' }}
              value={activeFilters[f.key] || 'ALL'}
              onChange={e => {
                setActiveFilters(prev => ({ ...prev, [f.key]: e.target.value }));
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All {f.label}s</option>
              {f.options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ))}
        </div>

        {/* Right: Column Picker, Export, Action Button */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Button
              variant="outline"
              size="sm"
              icon={Columns}
              onClick={() => setShowColumnPicker(!showColumnPicker)}
            >
              Columns
            </Button>
            {showColumnPicker && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '110%',
                zIndex: 100,
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-md)',
                padding: '0.75rem',
                minWidth: '180px'
              }}>
                <div style={{ fontWeight: 600, fontSize: '0.75rem', color: 'var(--slate-400)', marginBottom: '0.5rem' }}>TOGGLE COLUMNS</div>
                {columns.map(c => (
                  <label key={c.key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', padding: '0.25rem 0', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={!hiddenColumnKeys.has(c.key)}
                      onChange={() => toggleColumnVisibility(c.key)}
                    />
                    {c.label}
                  </label>
                ))}
              </div>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={Download}
            onClick={() => alert(`Exporting ${filteredData.length} records as CSV...`)}
          >
            Export
          </Button>

          {actionButton}
        </div>
      </div>

      {/* Bulk Action Banner */}
      {selectedRowIds.size > 0 && (
        <div style={{
          backgroundColor: 'var(--primary-50)',
          padding: '0.5rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-color)',
          fontSize: '0.85rem'
        }}>
          <span style={{ fontWeight: 600, color: 'var(--primary-700)' }}>
            {selectedRowIds.size} row(s) selected
          </span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {bulkActions.map((ba, idx) => (
              <Button
                key={idx}
                variant="secondary"
                size="sm"
                onClick={() => ba.onClick(Array.from(selectedRowIds))}
              >
                {ba.label}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Table Content */}
      <div className="pf-table-container" style={{ border: 'none', borderRadius: 0 }}>
        <table className="pf-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <input
                  type="checkbox"
                  checked={paginatedData.length > 0 && selectedRowIds.size === paginatedData.length}
                  onChange={toggleSelectAll}
                />
              </th>
              {visibleColumns.map(col => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  style={{ cursor: col.sortable !== false ? 'pointer' : 'default' }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {col.label}
                    {col.sortable !== false && <ArrowUpDown size={12} style={{ opacity: 0.5 }} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row) => (
                <tr
                  key={row.id || Math.random()}
                  onClick={() => onRowClick && onRowClick(row)}
                  style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                >
                  <td onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedRowIds.has(row.id)}
                      onChange={() => toggleSelectRow(row.id)}
                    />
                  </td>
                  {visibleColumns.map(col => (
                    <td key={col.key}>
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={visibleColumns.length + 1}>
                  <EmptyState title="No matching records found" description="Try adjusting your search terms or filter selection." />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div style={{
        padding: '0.85rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.825rem',
        color: 'var(--text-secondary)'
      }}>
        <div>
          Showing {sortedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} to {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} entries
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          >
            <ChevronLeft size={16} />
          </Button>
          <span style={{ padding: '0 0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
