import { colors } from '../utils/theme';

export const Button = ({ 
  variant = 'primary', 
  size = 'md',
  className = '',
  children,
  ...props 
}) => {
  const baseClasses = 'rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const variantClasses = {
    primary: `bg-${colors.primary[600]} text-white hover:bg-${colors.primary[700]} focus:ring-${colors.primary[500]}`,
    secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
    outline: `border-2 border-${colors.primary[600]} text-${colors.primary[600]} hover:bg-${colors.primary[50]}`,
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({
  className = '',
  children,
  ...props
}) => {
  return (
    <div 
      className={`bg-white rounded-lg shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const StatusBadge = ({ status, className = '', ...props }) => {
  const getStatusStyles = (status) => {
    const lowerStatus = status.toLowerCase();
    switch (lowerStatus) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(status)} ${className}`}
      {...props}
    >
      {status}
    </span>
  );
};

export const Input = ({
  className = '',
  error,
  ...props
}) => {
  return (
    <div>
      <input
        className={\`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-\${colors.primary[500]} focus:border-\${colors.primary[500]} \${
          error ? 'border-red-500' : 'border-gray-300'
        } \${className}\`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
};

export const Select = ({
  className = '',
  error,
  children,
  ...props
}) => {
  return (
    <div>
      <select
        className={\`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-\${colors.primary[500]} focus:border-\${colors.primary[500]} \${
          error ? 'border-red-500' : 'border-gray-300'
        } \${className}\`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
};

export const TabButton = ({
  active = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      className={\`px-4 py-2 rounded-md transition-all \${
        active
          ? \`bg-\${colors.primary[600]} text-white shadow-md\`
          : 'bg-white text-gray-600 hover:bg-gray-50'
      } \${className}\`}
      {...props}
    >
      {children}
    </button>
  );
};
