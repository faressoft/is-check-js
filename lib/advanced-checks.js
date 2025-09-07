/**
 * Advanced validation utilities
 */

import { isString, isArray, isObject, isNumber, isObjectLike } from './basic-types.js';

/**
 * Check if value is empty
 * @param {*} value - The value to check
 * @returns {boolean} True if value is empty
 */
function isEmpty(value) {
  if (value == null) return true;
  if (isArray(value) || isString(value)) return value.length === 0;
  if (isObject(value)) return Object.keys(value).length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  return false;
}

/**
 * Check if value is a valid email address
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid email
 */
function isEmail(value) {
  if (!isString(value)) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

/**
 * Check if value is a valid URL
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid URL
 */
function isURL(value) {
  if (!isString(value)) return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if value is a valid phone number (basic format)
 * @param {*} value - The value to check
 * @returns {boolean} True if value matches basic phone number pattern
 */
function isPhoneNumber(value) {
  if (!isString(value)) return false;
  const phoneRegex = /^[\+]?[(]?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(value.replace(/\s/g, ''));
}

/**
 * Check if value is a valid JSON string
 * @param {*} value - The value to check
 * @returns {boolean} True if value is valid JSON
 */
function isJSON(value) {
  if (!isString(value)) return false;
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if value is a positive number
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a positive number
 */
function isPositive(value) {
  return isNumber(value) && value > 0;
}

/**
 * Check if value is a negative number
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a negative number
 */
function isNegative(value) {
  return isNumber(value) && value < 0;
}

/**
 * Check if value is zero
 * @param {*} value - The value to check
 * @returns {boolean} True if value is zero
 */
function isZero(value) {
  return value === 0;
}

/**
 * Check if value is an integer
 * @param {*} value - The value to check
 * @returns {boolean} True if value is an integer
 */
function isInteger(value) {
  return Number.isInteger(value);
}

/**
 * Check if value is a float
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a float
 */
function isFloat(value) {
  return isNumber(value) && !Number.isInteger(value);
}

/**
 * Check if value is an even number
 * @param {*} value - The value to check
 * @returns {boolean} True if value is even
 */
function isEven(value) {
  return isInteger(value) && value % 2 === 0;
}

/**
 * Check if value is an odd number
 * @param {*} value - The value to check
 * @returns {boolean} True if value is odd
 */
function isOdd(value) {
  return isInteger(value) && value % 2 !== 0;
}

/**
 * Check if value is a valid credit card number (using Luhn algorithm)
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid credit card number
 */
function isCreditCard(value) {
  if (!isString(value) && !isNumber(value)) return false;
  
  const cardNumber = String(value).replace(/\s|-/g, '');
  if (!/^\d{13,19}$/.test(cardNumber)) return false;
  
  // Luhn algorithm
  let sum = 0;
  let alternate = false;
  
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber[i], 10);
    
    if (alternate) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    alternate = !alternate;
  }
  
  return sum % 10 === 0;
}

/**
 * Check if value is a valid IPv4 address
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid IPv4 address
 */
function isIPv4(value) {
  if (!isString(value)) return false;
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(value);
}

/**
 * Check if value is a valid IPv6 address
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid IPv6 address
 */
function isIPv6(value) {
  if (!isString(value)) return false;
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::1$|^::$/;
  return ipv6Regex.test(value);
}

/**
 * Check if value is a valid hexadecimal color
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid hex color
 */
function isHexColor(value) {
  if (!isString(value)) return false;
  const hexColorRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
  return hexColorRegex.test(value);
}

/**
 * Check if value is a valid UUID
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a valid UUID
 */
function isUUID(value) {
  if (!isString(value)) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(value);
}

/**
 * Check if value is within a specified range
 * @param {*} value - The value to check
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} True if value is within range
 */
function isInRange(value, min, max) {
  if (!isNumber(value) || !isNumber(min) || !isNumber(max)) return false;
  return value >= min && value <= max;
}

export {
  isEmpty,
  isEmail,
  isURL,
  isPhoneNumber,
  isJSON,
  isPositive,
  isNegative,
  isZero,
  isInteger,
  isFloat,
  isEven,
  isOdd,
  isCreditCard,
  isIPv4,
  isIPv6,
  isHexColor,
  isUUID,
  isInRange
};
