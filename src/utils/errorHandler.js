// Centralized error handling utilities

export const ERROR_TYPES = {
  VALIDATION: 'validation',
  AUTHENTICATION: 'authentication',
  NETWORK: 'network',
  PERMISSION: 'permission',
  NOT_FOUND: 'not_found',
  SERVER: 'server'
};

export const ERROR_MESSAGES = {
  // Authentication errors
  SESSION_EXPIRED: 'Your session has expired — please log in again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  LOGIN_REQUIRED: 'Please log in to continue.',
  INVALID_CREDENTIALS: 'Invalid email or password. Please try again.',
  
  // Network errors
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  TIMEOUT: 'Request timed out. Please try again.',
  
  // Validation errors
  REQUIRED_FIELD: 'This field is required.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters long.',
  PASSWORDS_DONT_MATCH: 'Passwords do not match.',
  TITLE_REQUIRED: 'Title is required.',
  STATUS_REQUIRED: 'Status is required.',
  INVALID_STATUS: 'Status must be open, in_progress, or closed.',
  DESCRIPTION_TOO_LONG: 'Description must be less than 1000 characters.',
  
  // Ticket errors
  TICKET_NOT_FOUND: 'Ticket not found.',
  FAILED_TO_CREATE_TICKET: 'Failed to create ticket. Please try again.',
  FAILED_TO_UPDATE_TICKET: 'Failed to update ticket. Please try again.',
  FAILED_TO_DELETE_TICKET: 'Failed to delete ticket. Please try again.',
  FAILED_TO_LOAD_TICKETS: 'Failed to load tickets. Please refresh the page.',
  
  // General errors
  UNEXPECTED_ERROR: 'An unexpected error occurred. Please try again.',
  TRY_AGAIN: 'Something went wrong. Please try again.'
};

export const getErrorMessage = (errorType, customMessage = null) => {
  if (customMessage) return customMessage;
  return ERROR_MESSAGES[errorType] || ERROR_MESSAGES.UNEXPECTED_ERROR;
};

export const isValidationError = (error) => {
  return error?.type === ERROR_TYPES.VALIDATION;
};

export const isAuthenticationError = (error) => {
  return error?.type === ERROR_TYPES.AUTHENTICATION;
};

export const isNetworkError = (error) => {
  return error?.type === ERROR_TYPES.NETWORK;
};

export const createError = (type, message = null, details = null) => {
  return {
    type,
    message: getErrorMessage(type, message),
    details,
    timestamp: new Date().toISOString()
  };
};

export const handleApiError = (error) => {
  if (error.response?.status === 401) {
    return createError(ERROR_TYPES.AUTHENTICATION, ERROR_MESSAGES.SESSION_EXPIRED);
  }
  
  if (error.response?.status === 403) {
    return createError(ERROR_TYPES.PERMISSION, ERROR_MESSAGES.UNAUTHORIZED);
  }
  
  if (error.response?.status === 404) {
    return createError(ERROR_TYPES.NOT_FOUND, ERROR_MESSAGES.TICKET_NOT_FOUND);
  }
  
  if (error.response?.status >= 500) {
    return createError(ERROR_TYPES.SERVER, ERROR_MESSAGES.SERVER_ERROR);
  }
  
  if (error.code === 'NETWORK_ERROR' || !navigator.onLine) {
    return createError(ERROR_TYPES.NETWORK, ERROR_MESSAGES.NETWORK_ERROR);
  }
  
  return createError(ERROR_TYPES.NETWORK, ERROR_MESSAGES.TRY_AGAIN);
};
