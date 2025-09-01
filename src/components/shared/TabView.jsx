import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styles from './TabView.module.css';

export const TabView = ({
  tabs,
  activeTab: controlledActiveTab,
  onChange,
  className,
  ...props
}) => {
  const [activeTab, setActiveTab] = useState(controlledActiveTab || tabs[0]?.id);

  useEffect(() => {
    if (controlledActiveTab !== undefined) {
      setActiveTab(controlledActiveTab);
    }
  }, [controlledActiveTab]);

  const handleTabClick = (tabId) => {
    if (onChange) {
      onChange(tabId);
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <div className={`${styles.container} ${className || ''}`} {...props}>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={`${styles.tab} ${
              activeTab === tab.id ? styles.tabActive : ''
            } ${tab.disabled ? styles.disabled : ''}`}
            onClick={() => !tab.disabled && handleTabClick(tab.id)}
            disabled={tab.disabled}
          >
            {tab.icon && (
              <span className="mr-2">{tab.icon}</span>
            )}
            {tab.label}
            {tab.badge && (
              <span className="ml-2 text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={tab.id}
          className={`${styles.tabPanel} ${
            activeTab === tab.id ? styles.tabPanelActive : ''
          }`}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};

TabView.propTypes = {
  tabs: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    content: PropTypes.node.isRequired,
    icon: PropTypes.node,
    badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    disabled: PropTypes.bool,
  })).isRequired,
  activeTab: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export default TabView;
