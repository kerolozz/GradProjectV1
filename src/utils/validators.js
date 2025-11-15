// Form Validation Utilities

/**
 * Validate required field
 */
export const required = (value) => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return 'This field is required';
  }
  return null;
};

/**
 * Validate email
 */
export const email = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value && !emailRegex.test(value)) {
    return 'Please enter a valid email address';
  }
  return null;
};

/**
 * Validate minimum length
 */
export const minLength = (min) => (value) => {
  if (value && value.length < min) {
    return `Must be at least ${min} characters`;
  }
  return null;
};

/**
 * Validate maximum length
 */
export const maxLength = (max) => (value) => {
  if (value && value.length > max) {
    return `Must be no more than ${max} characters`;
  }
  return null;
};

/**
 * Validate URL
 */
export const url = (value) => {
  try {
    new URL(value);
    return null;
  } catch {
    return 'Please enter a valid URL';
  }
};

/**
 * Validate phone number
 */
export const phoneNumber = (value) => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (value && !phoneRegex.test(value)) {
    return 'Please enter a valid phone number';
  }
  return null;
};

/**
 * Validate number range
 */
export const numberRange = (min, max) => (value) => {
  const num = Number(value);
  if (isNaN(num)) {
    return 'Must be a number';
  }
  if (num < min || num > max) {
    return `Must be between ${min} and ${max}`;
  }
  return null;
};

/**
 * Run multiple validators
 */
export const composeValidators = (...validators) => (value) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) return error;
  }
  return null;
};

