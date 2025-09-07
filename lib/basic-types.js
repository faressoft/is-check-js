/**
 * Basic type checking utilities
 */

/**
 * Check if value is a string
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a string
 */
function isString(value) {
  return typeof value === 'string';
}

/**
 * Check if value is a number (excluding NaN)
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a number and not NaN
 */
function isNumber(value) {
  return typeof value === 'number' && !isNaN(value);
}

/**
 * Check if value is a boolean
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a boolean
 */
function isBoolean(value) {
  return typeof value === 'boolean';
}

/**
 * Check if value is a function
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a function
 */
function isFunction(value) {
  return typeof value === 'function';
}

/**
 * Check if value is undefined
 * @param {*} value - The value to check
 * @returns {boolean} True if value is undefined
 */
function isUndefined(value) {
  return value === undefined;
}

/**
 * Check if value is null
 * @param {*} value - The value to check
 * @returns {boolean} True if value is null
 */
function isNull(value) {
  return value === null;
}

/**
 * Check if value is null or undefined
 * @param {*} value - The value to check
 * @returns {boolean} True if value is null or undefined
 */
function isNil(value) {
  return value == null;
}

/**
 * Check if value is an array
 * @param {*} value - The value to check
 * @returns {boolean} True if value is an array
 */
function isArray(value) {
  return Array.isArray(value);
}

/**
 * Check if value is a plain object (not array, null, or other objects)
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a plain object
 */
function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date) && !(value instanceof RegExp);
}

/**
 * Check if value is any type of object (including arrays, dates, etc.)
 * @param {*} value - The value to check
 * @returns {boolean} True if value is an object
 */
function isObjectLike(value) {
  return value !== null && typeof value === 'object';
}

/**
 * Check if value is a Date object
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a Date object
 */
function isDate(value) {
  return value instanceof Date && !isNaN(value.getTime());
}

/**
 * Check if value is a RegExp object
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a RegExp object
 */
function isRegExp(value) {
  return value instanceof RegExp;
}

/**
 * Check if value is a Symbol
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a Symbol
 */
function isSymbol(value) {
  return typeof value === 'symbol';
}

/**
 * Check if value is a BigInt
 * @param {*} value - The value to check
 * @returns {boolean} True if value is a BigInt
 */
function isBigInt(value) {
  return typeof value === 'bigint';
}

export {
  isString,
  isNumber,
  isBoolean,
  isFunction,
  isUndefined,
  isNull,
  isNil,
  isArray,
  isObject,
  isObjectLike,
  isDate,
  isRegExp,
  isSymbol,
  isBigInt
};
