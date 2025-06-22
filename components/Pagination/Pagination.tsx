import React from 'react';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, pageCount, onPageChange }) => (
  <div className="oclui-pagination">
    <button onClick={() => onPageChange(page - 1)} disabled={page <= 1}>&lt;</button>
    <span>{page} / {pageCount}</span>
    <button onClick={() => onPageChange(page + 1)} disabled={page >= pageCount}>&gt;</button>
  </div>
);
