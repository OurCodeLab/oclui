import React, { useState, useMemo } from 'react';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
}

export interface TableProps {
  columns: TableColumn[];
  data: Array<Record<string, any>>;
  pageSize?: number;
}

export const Table: React.FC<TableProps> = ({ columns, data, pageSize = 10 }) => {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const [colWidths, setColWidths] = useState<Record<string, number>>(
    Object.fromEntries(columns.map(col => [col.key, col.width || 150]))
  );
  const [resizing, setResizing] = useState<{ key: string; startX: number; startWidth: number } | null>(null);

  // Filtering
  const filteredData = useMemo(() => {
    return data.filter(row =>
      columns.every(col => {
        const filter = filters[col.key];
        if (!filter) return true;
        return String(row[col.key] ?? '').toLowerCase().includes(filter.toLowerCase());
      })
    );
  }, [data, filters, columns]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal === bVal) return 0;
      if (sortOrder === 'asc') return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });
  }, [filteredData, sortKey, sortOrder]);

  // Pagination
  const pageCount = Math.ceil(sortedData.length / pageSize);
  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  // Resizing
  const handleMouseDown = (key: string, e: React.MouseEvent) => {
    setResizing({ key, startX: e.clientX, startWidth: colWidths[key] });
  };
  const handleMouseMove = (e: MouseEvent) => {
    if (!resizing) return;
    const delta = e.clientX - resizing.startX;
    setColWidths(widths => ({ ...widths, [resizing.key]: Math.max(60, resizing.startWidth + delta) }));
  };
  const handleMouseUp = () => setResizing(null);
  React.useEffect(() => {
    if (!resizing) return;
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  });

  // Animations: fade in rows
  return (
    <div className="oclui-table-wrapper">
      <table className="oclui-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                style={{ width: colWidths[col.key], position: 'relative', transition: 'width 0.3s' }}
                className={col.sortable ? 'oclui-table-sortable' : ''}
                onClick={() => {
                  if (!col.sortable) return;
                  if (sortKey === col.key) setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'));
                  else {
                    setSortKey(col.key);
                    setSortOrder('asc');
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>{col.label}</span>
                  {col.sortable && (
                    <span className="oclui-table-sort-arrow" style={{ marginLeft: 6, transition: 'transform 0.2s' }}>
                      {sortKey === col.key ? (sortOrder === 'asc' ? '▲' : '▼') : '↕'}
                    </span>
                  )}
                  <span
                    className="oclui-table-resizer"
                    onMouseDown={e => handleMouseDown(col.key, e)}
                    style={{ cursor: 'col-resize', marginLeft: 8 }}
                  />
                </div>
                {col.filterable && (
                  <input
                    className="oclui-table-filter"
                    type="text"
                    placeholder={`Filter ${col.label}`}
                    value={filters[col.key] || ''}
                    onClick={e => e.stopPropagation()}
                    onChange={e => setFilters(f => ({ ...f, [col.key]: e.target.value }))}
                    style={{ marginTop: 4, width: '90%' }}
                  />
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pagedData.map((row, i) => (
            <tr
              key={i}
              className="oclui-table-row"
              style={{ animation: 'oclui-fade-in 0.5s', animationDelay: `${i * 0.03}s` }}
            >
              {columns.map(col => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="oclui-table-pagination">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</button>
        <span>{page} / {pageCount}</span>
        <button onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</button>
      </div>
    </div>
  );
};
