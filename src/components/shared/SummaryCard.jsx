import React from 'react';
import PropTypes from 'prop-types';
import styles from './SummaryCard.module.css';

export const SummaryCard = ({
  title,
  value,
  subtitle,
  trend,
  icon: Icon,
  className,
  ...props
}) => {
  const getTrendClass = () => {
    if (!trend) return '';
    return trend > 0 ? styles.trendUp : styles.trendDown;
  };

  return (
    <div className={`${styles.card} ${className || ''}`} {...props}>
      {Icon && <Icon className={styles.icon} />}
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.value}>{value}</div>
      {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      {trend !== undefined && (
        <div className={`${styles.trend} ${getTrendClass()}`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
};

SummaryCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  subtitle: PropTypes.string,
  trend: PropTypes.number,
  icon: PropTypes.elementType,
  className: PropTypes.string,
};

export default SummaryCard;
