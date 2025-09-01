export const colors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  success: {
    light: '#86efac',
    main: '#22c55e',
    dark: '#15803d',
  },
  warning: {
    light: '#fde047',
    main: '#eab308',
    dark: '#a16207',
  },
  error: {
    light: '#fca5a5',
    main: '#ef4444',
    dark: '#b91c1c',
  },
  pending: {
    light: '#e2e8f0',
    main: '#64748b',
    dark: '#334155',
  },
  text: {
    primary: '#1e293b',
    secondary: '#475569',
    disabled: '#94a3b8',
  },
  background: {
    default: '#f8fafc',
    paper: '#ffffff',
  },
  border: '#e2e8f0',
};

export const statusColors = {
  completed: colors.success,
  'in-progress': colors.warning,
  pending: colors.pending,
  failed: colors.error,
};

export const getStatusColor = (status) => {
  const normalizedStatus = status.toLowerCase().replace(/\s+/g, '-');
  return statusColors[normalizedStatus] || statusColors.pending;
};
