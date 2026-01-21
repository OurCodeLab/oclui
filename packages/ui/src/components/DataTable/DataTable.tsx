import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/utils'

// Icons as inline SVGs for zero dependencies
const DownloadIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
  </svg>
)

const FilterIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
  </svg>
)

const ColumnsIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.67 5v14H9.33V5h5.34zm1 14H21V5h-5.33v14zm-7.34 0V5H3v14h5.33z" />
  </svg>
)

const SortIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 5.83L15.17 9l1.41-1.41L12 3 7.41 7.59 8.83 9 12 5.83zm0 12.34L8.83 15l-1.41 1.41L12 21l4.59-4.59L15.17 15 12 18.17z" />
  </svg>
)

const SortUpIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z" />
  </svg>
)

const SortDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
  </svg>
)

function getNestedValue<T = unknown>(obj: Record<string, unknown>, accessor?: string): T | undefined {
  if (!accessor) return undefined
  if (!accessor.includes('.')) return obj[accessor] as T
  return accessor.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, obj) as T
}

export interface DataTableColumn<T = Record<string, unknown>> {
  /** Unique accessor key for the column (supports dot notation for nested values) */
  accessor: string
  /** Column header display text */
  header: string
  /** Custom render function for the cell content */
  data?: (row: T) => React.ReactNode
  /** Value modifier function */
  modifier?: (value: unknown, row: T) => React.ReactNode
}

export interface DataTableProps<T extends Record<string, unknown> = Record<string, unknown>> {
  /** Array of column definitions */
  columns: DataTableColumn<T>[]
  /** Array of data rows */
  data: T[]
  /** Custom actions renderer for each row */
  actions?: (row: T) => React.ReactNode
  /** Placeholder text when no data */
  placeholder?: string
  /** Callback when row is selected */
  onRowSelect?: (key: unknown) => void
  /** Currently selected row keys */
  selectedRows?: unknown[]
  /** Enable row selection */
  enableSelection?: boolean
  /** Key accessor for row identification */
  accessorKey?: string
  /** Enable action bar (search, export, columns) */
  enableActions?: boolean
  /** Unique table name for localStorage persistence */
  tableName?: string
  /** Enable pagination */
  enablePagination?: boolean
  /** Available page size options */
  pageSizeOptions?: number[]
  /** Additional className for the container */
  className?: string
}

/**
 * DataTable component with sorting, filtering, pagination, column visibility, and CSV export.
 * 
 * @example
 * ```tsx
 * <DataTable
 *   columns={[
 *     { accessor: 'name', header: 'Name' },
 *     { accessor: 'email', header: 'Email' },
 *   ]}
 *   data={users}
 *   enablePagination
 *   enableActions
 * />
 * ```
 */
export function DataTable<T extends Record<string, unknown> = Record<string, unknown>>({
  actions,
  columns,
  data,
  placeholder,
  onRowSelect,
  selectedRows,
  enableSelection,
  accessorKey,
  enableActions,
  tableName,
  enablePagination = false,
  pageSizeOptions = [5, 10, 25, 50],
  className,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('')
  
  const storageId = useMemo(() => {
    if (tableName) return tableName
    if (typeof window !== 'undefined' && window.location?.href) {
      return encodeURIComponent(window.location.href)
    }
    return 'default-table'
  }, [tableName])

  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(() => {
    try {
      const saved = localStorage.getItem(`${storageId}-sortConfig`)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [resizingCol, setResizingCol] = useState<string | null>(null)
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(`${storageId}-columnWidths`)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // Per-column filter state
  const [columnFilters, setColumnFilters] = useState<Record<string, Set<string>>>({})
  const [openFilter, setOpenFilter] = useState<string | null>(null)
  const headerRefs = useRef<Record<string, HTMLTableCellElement | null>>({})
  const portalDivRef = useRef<HTMLDivElement | null>(null)
  const [menuCoords, setMenuCoords] = useState<{ top: number; left: number } | null>(null)
  const [showColumnSelector, setShowColumnSelector] = useState(false)
  const columnSelectorRef = useRef<HTMLDivElement | null>(null)

  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    ;(columns || []).forEach((c) => {
      initial[c.accessor] = true
    })
    return initial
  })

  const [filterSearch, setFilterSearch] = useState('')

  const sortedData = useMemo(() => {
    if (!sortConfig) return data
    return [...data].sort((a, b) => {
      const aValue = getNestedValue(a, sortConfig.key)
      const bValue = getNestedValue(b, sortConfig.key)
      if (aValue === undefined || aValue === null) return 1
      if (bValue === undefined || bValue === null) return -1
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })
  }, [data, sortConfig])

  const filteredData = useMemo(() => {
    const q = searchQuery?.toLowerCase() || ''
    if (!Array.isArray(sortedData)) return []
    
    let res = sortedData.filter((row) => 
      JSON.stringify(row).toLowerCase().includes(q)
    )

    const filters = columnFilters || {}
    const filterKeys = Object.keys(filters).filter((k) => filters[k] && filters[k].size > 0)
    if (filterKeys.length === 0) return res

    res = res.filter((row) => {
      return filterKeys.every((accessor) => {
        const allowed = filters[accessor]
        const val = getNestedValue(row, accessor)
        const str = val === null || val === undefined ? '' : String(val)
        return allowed.has(str)
      })
    })

    return res
  }, [sortedData, searchQuery, columnFilters])

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(pageSizeOptions[1] || 10)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, pageSize])

  const totalItems = filteredData?.length || 0
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  const paginatedData = enablePagination
    ? filteredData?.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    : filteredData

  const requestSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc'
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    const newSortConfig = { key, direction }
    setSortConfig(newSortConfig)
    try {
      localStorage.setItem(`${storageId}-sortConfig`, JSON.stringify(newSortConfig))
    } catch { /* ignore */ }
  }

  const getSortIcon = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <SortIcon className="ml-1 text-muted-foreground" />
    }
    return sortConfig.direction === 'asc' 
      ? <SortUpIcon className="ml-1 text-foreground" />
      : <SortDownIcon className="ml-1 text-foreground" />
  }

  const handleExport = () => {
    const csv = [columns.map((col) => col.header).join(',')]
    sortedData.forEach((row) => {
      csv.push(columns.map((col) => {
        const val = getNestedValue(row, col.accessor)
        return val !== undefined && val !== null ? String(val) : ''
      }).join(','))
    })
    const blob = new Blob([csv.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'table-data.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleMouseDown = (accessor: string) => () => {
    setResizingCol(accessor)
  }

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (resizingCol) {
      const newWidths = { ...columnWidths }
      const th = document.querySelector(`th[data-accessor='${resizingCol}']`)
      if (th) {
        const newWidth = e.clientX - th.getBoundingClientRect().left
        newWidths[resizingCol] = Math.max(newWidth, 40)
        setColumnWidths(newWidths)
        try {
          localStorage.setItem(`${storageId}-columnWidths`, JSON.stringify(newWidths))
        } catch { /* ignore */ }
      }
    }
  }, [resizingCol, columnWidths, storageId])

  const handleMouseUp = useCallback(() => {
    setResizingCol(null)
  }, [])

  const getUniqueValuesForColumn = (accessor: string): string[] => {
    const set = new Set<string>()
    ;(data || []).forEach((row) => {
      const v = getNestedValue(row, accessor)
      set.add(v === null || v === undefined ? '' : String(v))
    })
    return Array.from(set).sort()
  }

  const toggleFilterValue = (accessor: string, value: string) => {
    setColumnFilters((prev) => {
      const next = { ...(prev || {}) }
      const current = new Set(next[accessor] ? Array.from(next[accessor]) : [])
      if (current.has(value)) current.delete(value)
      else current.add(value)
      next[accessor] = current
      return next
    })
  }

  const clearFilter = (accessor: string) => {
    setColumnFilters((prev) => {
      const next = { ...(prev || {}) }
      delete next[accessor]
      return next
    })
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    
    const onDocClick = (e: MouseEvent) => {
      if (openFilter) {
        const headerEl = headerRefs.current[openFilter]
        const portalEl = portalDivRef.current
        if (headerEl && headerEl.contains(e.target as Node)) return
        if (portalEl && portalEl.contains(e.target as Node)) return
        setOpenFilter(null)
      }
    }
    
    document.addEventListener('click', onDocClick)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('click', onDocClick)
    }
  }, [handleMouseMove, handleMouseUp, openFilter])

  // Create portal container
  useEffect(() => {
    const div = document.createElement('div')
    div.style.position = 'absolute'
    div.style.top = '0'
    div.style.left = '0'
    div.style.width = '0'
    div.style.height = '0'
    div.style.zIndex = '9999'
    document.body.appendChild(div)
    portalDivRef.current = div
    return () => {
      if (portalDivRef.current) document.body.removeChild(portalDivRef.current)
      portalDivRef.current = null
    }
  }, [])

  // Compute menu coords
  useEffect(() => {
    if (!openFilter) {
      setMenuCoords(null)
      setFilterSearch('')
      return
    }
    const th = headerRefs.current[openFilter]
    if (!th) return
    const rect = th.getBoundingClientRect()
    setMenuCoords({
      top: rect.bottom + window.scrollY + 6,
      left: rect.right + window.scrollX - 220,
    })
  }, [openFilter])

  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endIndex = Math.min(currentPage * pageSize, totalItems)

  // Responsive
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth < 768
    return false
  })

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className={cn('overflow-x-auto w-full', className)}>
      {/* Action Bar */}
      {enableActions && (
        <div className="flex justify-between items-center mb-4">
          <input
            className="w-full max-w-md px-3 py-2 text-sm border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex flex-row items-center gap-2">
            <button
              className="h-10 w-10 rounded-full hover:bg-muted flex items-center justify-center text-foreground transition-colors"
              onClick={handleExport}
              aria-label="Export as CSV"
            >
              <DownloadIcon />
            </button>
            <button
              className="h-10 w-10 rounded-full hover:bg-muted flex items-center justify-center text-foreground transition-colors"
              onClick={() => setShowColumnSelector((s) => !s)}
              aria-label="Choose columns"
            >
              <ColumnsIcon />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Card View */}
      {isMobile ? (
        <div className="flex flex-col gap-3">
          {paginatedData && paginatedData.length > 0 ? (
            paginatedData.map((row, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-3 bg-card text-card-foreground shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {enableSelection && (
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-input text-primary focus:ring-ring"
                        checked={selectedRows?.includes(getNestedValue(row, accessorKey))}
                        onChange={() => onRowSelect?.(getNestedValue(row, accessorKey))}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                    <div className="flex flex-col gap-2">
                      {(columns || [])
                        ?.filter((c) => visibleColumns[c.accessor])
                        .map((column) => (
                          <div key={column.accessor} className="text-sm">
                            <div className="text-xs text-muted-foreground">{column.header}</div>
                            <div className="font-medium">
                              {column.data
                                ? column.data(row)
                                : column.modifier
                                ? column.modifier(getNestedValue(row, column.accessor), row)
                                : (getNestedValue(row, column.accessor) as React.ReactNode) || '-'}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                  {actions && <div className="ml-2">{actions(row)}</div>}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-muted-foreground">
              {placeholder || 'No data available'}
            </div>
          )}
        </div>
      ) : (
        /* Desktop Table View */
        <table className="min-w-full divide-y divide-border border border-border rounded-lg overflow-hidden">
          <thead className="bg-muted text-sm font-semibold text-muted-foreground">
            <tr>
              {enableSelection && <th className="p-3 text-left w-12"></th>}
              {columns
                ?.filter((c) => visibleColumns[c.accessor])
                .map((column) => (
                  <th
                    key={column.accessor}
                    data-accessor={column.accessor}
                    style={{ width: columnWidths[column.accessor] || 'auto' }}
                    className="p-3 relative select-none cursor-pointer text-left whitespace-nowrap"
                    ref={(el) => {
                      headerRefs.current[column.accessor] = el
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span
                          onClick={() => requestSort(column.accessor)}
                          className="select-none"
                        >
                          {column.header}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            requestSort(column.accessor)
                          }}
                          className="p-1 rounded hover:bg-accent transition-colors"
                          aria-label={`Sort ${column.header}`}
                        >
                          {getSortIcon(column.accessor)}
                        </button>
                        <button
                          type="button"
                          className={cn(
                            'p-1 rounded hover:bg-accent transition-colors flex items-center gap-1',
                            columnFilters?.[column.accessor]?.size > 0 && 'bg-primary/10'
                          )}
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpenFilter(openFilter === column.accessor ? null : column.accessor)
                          }}
                          aria-label={`Filter ${column.header}`}
                        >
                          <FilterIcon
                            className={cn(
                              'text-sm',
                              columnFilters?.[column.accessor]?.size > 0
                                ? 'text-primary'
                                : 'text-muted-foreground'
                            )}
                          />
                          {columnFilters?.[column.accessor]?.size > 0 && (
                            <span
                              className="w-2 h-2 rounded-full bg-primary inline-block"
                              aria-hidden
                            />
                          )}
                        </button>
                        <div
                          className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/50"
                          onMouseDown={handleMouseDown(column.accessor)}
                        />
                      </div>
                    </div>
                  </th>
                ))}
              {actions && <th className="p-3 text-left">Actions</th>}
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-border bg-background">
            {paginatedData && paginatedData.length > 0 ? (
              paginatedData.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() =>
                    enableSelection && onRowSelect?.(getNestedValue(row, accessorKey))
                  }
                >
                  {enableSelection && (
                    <td className="p-3">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-input text-primary focus:ring-ring"
                        checked={selectedRows?.includes(getNestedValue(row, accessorKey))}
                        onChange={() => onRowSelect?.(getNestedValue(row, accessorKey))}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                  )}
                  {columns
                    ?.filter((c) => visibleColumns[c.accessor])
                    .map((column) => (
                      <td key={column.accessor} className="p-3 text-foreground">
                        {column.data
                          ? column.data(row)
                          : column.modifier
                          ? column.modifier(getNestedValue(row, column.accessor), row)
                          : (getNestedValue(row, column.accessor) as React.ReactNode) || '-'}
                      </td>
                    ))}
                  {actions && <td className="p-3">{actions(row)}</td>}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (enableSelection ? 2 : 1)}
                  className="text-center py-6 text-muted-foreground"
                >
                  {placeholder || 'No data available'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Pagination */}
      {enablePagination && (
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex} to {endIndex} of {totalItems}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1.5 bg-background border border-input rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              Prev
            </button>
            <div className="px-3 py-1.5 border border-input rounded-md bg-muted text-sm">
              {currentPage} / {totalPages}
            </div>
            <button
              className="px-3 py-1.5 bg-background border border-input rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-colors"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              Next
            </button>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-muted-foreground">Rows per page:</label>
            <div className="relative">
              <select
                className="appearance-none border border-input rounded-md px-3 py-1.5 text-sm bg-background pr-8 focus:outline-none focus:ring-2 focus:ring-ring"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                aria-label="Rows per page"
              >
                {pageSizeOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <svg
                className="pointer-events-none absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Filter Menu Portal */}
      {portalDivRef.current &&
        openFilter &&
        menuCoords &&
        createPortal(
          <div
            className="bg-popover text-popover-foreground border border-border rounded-lg shadow-lg z-50"
            style={{
              position: 'absolute',
              top: menuCoords.top + 'px',
              left: menuCoords.left + 'px',
              minWidth: 220,
              maxHeight: '60vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 text-sm font-semibold border-b border-border">
              Filter {columns.find((c) => c.accessor === openFilter)?.header}
            </div>
            <div className="p-3">
              <input
                type="search"
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                placeholder="Search..."
                className="w-full px-2 py-1.5 border border-input rounded-md text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring mb-2"
              />
              {getUniqueValuesForColumn(openFilter)
                ?.filter((v) => v.toLowerCase().includes(filterSearch.toLowerCase()))
                .map((val) => {
                  const checked = columnFilters?.[openFilter]?.has(val)
                  return (
                    <label key={val} className="flex items-center gap-2 py-1 text-sm cursor-pointer hover:bg-muted rounded px-1">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-input text-primary focus:ring-ring"
                        checked={!!checked}
                        onChange={() => toggleFilterValue(openFilter, val)}
                      />
                      <span className="truncate">{val === '' ? '(empty)' : val}</span>
                    </label>
                  )
                })}
            </div>
            <div className="flex items-center justify-between p-3 border-t border-border">
              <button
                className="text-sm text-muted-foreground underline hover:text-foreground transition-colors"
                onClick={() => clearFilter(openFilter)}
              >
                Clear
              </button>
              <button
                className="text-sm bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors"
                onClick={() => setOpenFilter(null)}
              >
                Done
              </button>
            </div>
          </div>,
          portalDivRef.current
        )}

      {/* Column Selector Portal */}
      {portalDivRef.current &&
        showColumnSelector &&
        createPortal(
          <div
            className="bg-popover text-popover-foreground border border-border rounded-lg shadow-lg z-50"
            style={{
              position: 'absolute',
              top: 80,
              right: 20,
              minWidth: 220,
              maxHeight: '60vh',
              overflow: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
            ref={columnSelectorRef}
          >
            <div className="p-3 text-sm font-semibold border-b border-border">
              Choose columns
            </div>
            <div className="p-3">
              {(columns || []).map((col) => (
                <label
                  key={col.accessor}
                  className="flex items-center gap-2 py-1 text-sm cursor-pointer hover:bg-muted rounded px-1"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-input text-primary focus:ring-ring"
                    checked={!!visibleColumns[col.accessor]}
                    onChange={() =>
                      setVisibleColumns((prev) => ({
                        ...prev,
                        [col.accessor]: !prev[col.accessor],
                      }))
                    }
                  />
                  <span className="truncate">{col.header}</span>
                </label>
              ))}
            </div>
            <div className="flex items-center justify-between p-3 border-t border-border">
              <button
                className="text-sm text-muted-foreground underline hover:text-foreground transition-colors"
                onClick={() => {
                  const next: Record<string, boolean> = {}
                  ;(columns || []).forEach((c) => (next[c.accessor] = true))
                  setVisibleColumns(next)
                }}
              >
                Select all
              </button>
              <button
                className="text-sm text-muted-foreground underline hover:text-foreground transition-colors"
                onClick={() => {
                  const next: Record<string, boolean> = {}
                  ;(columns || []).forEach((c) => (next[c.accessor] = false))
                  setVisibleColumns(next)
                }}
              >
                Clear
              </button>
            </div>
          </div>,
          portalDivRef.current
        )}
    </div>
  )
}

export default DataTable
