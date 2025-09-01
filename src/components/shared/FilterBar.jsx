import React from 'react';
import PropTypes from 'prop-types';
import styles from './FilterBar.module.css';

export const FilterBar = ({
  filters,
  onFilterChange,
  onSearch,
  onClear,
  searchPlaceholder = 'Search...',
  className,
  ...props
}) => {
  const handleFilterChange = (filterId, value) => {
    onFilterChange?.(filterId, value);
  };

  const handleSearch = (e) => {
    onSearch?.(e.target.value);
  };

  const handleClear = () => {
    onClear?.();
  };

  return (
    <div className={`${styles.container} ${className || ''}`} {...props}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder={searchPlaceholder}
        onChange={handleSearch}
      />
      
      {filters?.map((filter) => (
        <select
          key={filter.id}
          className={styles.select}
          value={filter.value}
          onChange={(e) => handleFilterChange(filter.id, e.target.value)}
        >
          <option value="">{filter.placeholder}</option>
          {filter.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ))}

      {onClear && (
        <button
          className={`${styles.button} ${styles.clearButton}`}
          onClick={handleClear}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

FilterBar.propTypes = {
  filters: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    placeholder: PropTypes.string.isRequired,
    value: PropTypes.string,
    options: PropTypes.arrayOf(PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })).isRequired,
  })),
  onFilterChange: PropTypes.func,
  onSearch: PropTypes.func,
  onClear: PropTypes.func,
  searchPlaceholder: PropTypes.string,
  className: PropTypes.string,
};

export default FilterBar;
