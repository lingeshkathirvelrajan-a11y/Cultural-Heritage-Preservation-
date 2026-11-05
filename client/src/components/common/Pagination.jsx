import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    const delta = 2;
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  const btnBase = 'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200';
  const activeBtn = `${btnBase} bg-accent-500 text-white shadow-md`;
  const normalBtn = `${btnBase} bg-white border border-primary-200 text-charcoal hover:bg-primary-100 hover:border-primary-300`;
  const disabledBtn = `${btnBase} bg-gray-50 text-gray-300 cursor-not-allowed border border-gray-200`;

  return (
    <div className="flex items-center justify-center gap-1.5 mt-10" role="navigation" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={currentPage === 1 ? disabledBtn : normalBtn}
        aria-label="Previous page"
      >
        <FiChevronLeft size={16} />
      </button>

      {getPages().map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} className="w-9 h-9 flex items-center justify-center text-gray-400">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={page === currentPage ? activeBtn : normalBtn}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={currentPage === totalPages ? disabledBtn : normalBtn}
        aria-label="Next page"
      >
        <FiChevronRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;
