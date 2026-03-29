import './Pagination.css';

/** Smart page-number list: always shows first/last, ellipsis in between. */
const getPageNumbers = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
  if (current < total - 2) pages.push('...');
  if (total > 1) pages.push(total);
  return pages;
};

/**
 * Reusable pagination bar.
 * Props:
 *   currentPage  - 1-based current page number
 *   totalPages   - total number of pages
 *   totalItems   - total item count (for the "Showing X–Y of Z" label)
 *   itemsPerPage - items per page (for the label)
 *   onPageChange - (page: number) => void
 */
const Pagination = ({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange }) => {
  if (totalPages <= 1) return null;

  const from = (currentPage - 1) * itemsPerPage + 1;
  const to   = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <>
      <p className="pagination-info">Showing {from}–{to} of {totalItems}</p>
      <div className="pagination">
        <button
          className="page-nav"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ← Prev
        </button>

        {getPageNumbers(currentPage, totalPages).map((p, i) =>
          p === '...'
            ? <span key={`dots-${i}`} className="page-dots">…</span>
            : <button
                key={p}
                className={`page-btn ${currentPage === p ? 'active' : ''}`}
                onClick={() => onPageChange(p)}
              >
                {p}
              </button>
        )}

        <button
          className="page-nav"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next →
        </button>
      </div>
    </>
  );
};

export default Pagination;
