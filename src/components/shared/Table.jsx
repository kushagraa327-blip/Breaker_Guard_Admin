import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import styles from './Table.module.css';

export const Table = ({
  columns,
  data,
  pagination,
  loading,
  onSort,
  sortColumn,
  sortDirection,
  onRowClick,
  className,
  ...props
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = pagination?.pageSize || 10;

  const paginatedData = useMemo(() => {
    if (!pagination) return data;
    const start = (currentPage - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, currentPage, pageSize, pagination]);

  const totalPages = pagination
    ? Math.ceil(data.length / pageSize)
    : 1;

  const handleSort = (column) => {
    if (!column.sortable || !onSort) return;
    const direction = 
      sortColumn === column.key && sortDirection === 'asc' ? 'desc' : 'asc';
    onSort(column.key, direction);
  };

  const renderSortIcon = (column) => {
    if (!column.sortable) return null;
    if (sortColumn !== column.key) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  return (
    <div 
      className={`${styles.tableContainer} ${loading ? styles.loading : ''} ${className || ''}`}
      {...props}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`${styles.th} ${column.sortable ? styles.sortable : ''}`}
                onClick={() => handleSort(column)}
                style={{ width: column.width }}
              >
                {column.title} {renderSortIcon(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, index) => (
            <tr
              key={row.id || index}
              className={styles.tr}
              onClick={() => onRowClick?.(row)}
              style={{ cursor: onRowClick ? 'pointer' : 'default' }}
            >
              {columns.map((column) => (
                <td key={column.key} className={styles.td}>
                  {column.render?.(row[column.key], row) || row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {pagination && totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageButton}
            onClick={() => setCurrentPage(p => p - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className={styles.pageButton}
            onClick={() => setCurrentPage(p => p + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

Table.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    width: PropTypes.string,
    sortable: PropTypes.bool,
    render: PropTypes.func,
  })).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  pagination: PropTypes.shape({
    pageSize: PropTypes.number,
  }),
  loading: PropTypes.bool,
  onSort: PropTypes.func,
  sortColumn: PropTypes.string,
  sortDirection: PropTypes.oneOf(['asc', 'desc']),
  onRowClick: PropTypes.func,
  className: PropTypes.string,
};

export default Table;
