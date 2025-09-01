import React from 'react';
import PropTypes from 'prop-types';
import styles from './ToggleSwitch.module.css';

export const ToggleSwitch = ({
  checked,
  onChange,
  label,
  disabled,
  loading,
  className,
  ...props
}) => {
  return (
    <label 
      className={`${styles.container} ${loading ? styles.loading : ''} ${className || ''}`}
    >
      <div className={styles.switch}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          disabled={disabled || loading}
          {...props}
        />
        <span className={styles.slider} />
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};

ToggleSwitch.propTypes = {
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  label: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  className: PropTypes.string,
};

export default ToggleSwitch;
