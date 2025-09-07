/**
 * is-check-js - A comprehensive utility library for type checking and validation
 * @version 1.0.0
 */

import * as basicTypes from './lib/basic-types.js';
import * as advancedChecks from './lib/advanced-checks.js';

// Convenience method to check if value matches any of the provided predicates
export const isAny = (value, ...predicates) => {
  return predicates.some(predicate => {
    if (typeof predicate === 'function') {
      return predicate(value);
    }
    return value === predicate;
  });
};

// Convenience method to check if value matches all of the provided predicates
export const isAll = (value, ...predicates) => {
  return predicates.every(predicate => {
    if (typeof predicate === 'function') {
      return predicate(value);
    }
    return value === predicate;
  });
};

// Check if value is of a specific type using string comparison
export const isType = (value, type) => {
  const valueType = typeof value;
  if (type === 'array') return Array.isArray(value);
  if (type === 'null') return value === null;
  if (type === 'date') return value instanceof Date;
  if (type === 'regexp') return value instanceof RegExp;
  if (type === 'object') return value !== null && valueType === 'object' && !Array.isArray(value) && !(value instanceof Date) && !(value instanceof RegExp);
  return valueType === type;
};

// Check if value is truthy
export const isTruthy = (value) => Boolean(value);

// Check if value is falsy
export const isFalsy = (value) => !Boolean(value);

// Get the type of a value as a string
export const getType = (value) => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (value instanceof Date) return 'date';
  if (value instanceof RegExp) return 'regexp';
  return typeof value;
};

// Re-export all functions from basic types and advanced checks
export * from './lib/basic-types.js';
export * from './lib/advanced-checks.js';
