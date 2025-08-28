import { clsx } from 'clsx';
import { format, isToday, isTomorrow, isYesterday, parseISO } from 'date-fns';

export function cn(...inputs) {
  return clsx(inputs);
}

export function formatDate(date) {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  
  if (isToday(dateObj)) {
    return 'Today';
  }
  
  if (isTomorrow(dateObj)) {
    return 'Tomorrow';
  }
  
  if (isYesterday(dateObj)) {
    return 'Yesterday';
  }
  
  return format(dateObj, 'MMM d, yyyy');
}

export function formatDateTime(date) {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM d, yyyy \'at\' h:mm a');
}

export function getStatusColor(status) {
  switch (status) {
    case 'PENDING':
      return 'badge-pending';
    case 'IN_PROGRESS':
      return 'badge-in-progress';
    case 'COMPLETED':
      return 'badge-completed';
    case 'CANCELLED':
      return 'badge-cancelled';
    default:
      return 'badge-pending';
  }
}



export function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
