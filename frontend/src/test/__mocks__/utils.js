// Real implementation for cn function since it's critical for class joining
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const formatDate = jest.fn((date) => 'Jan 1, 2024');

export const getStatusColor = jest.fn((status) => `badge-${status.toLowerCase()}`);

export const capitalizeFirst = jest.fn((str) => 
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
);
