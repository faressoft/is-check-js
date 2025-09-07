/**
 * Tests for utility functions
 */

import { isAny, isAll, isType, isTruthy, isFalsy, getType, isString, isNumber } from '../index.js';

describe('Utility Functions', () => {
  describe('isAny', () => {
    test('should return true if value matches any predicate', () => {
      expect(isAny('hello', isString, isNumber)).toBe(true);
      expect(isAny(123, isString, isNumber)).toBe(true);
      expect(isAny('test', 'test', 'other')).toBe(true);
    });

    test('should return false if value matches no predicates', () => {
      expect(isAny([], isString, isNumber)).toBe(false);
      expect(isAny('hello', isNumber)).toBe(false);
      expect(isAny('test', 'other', 'another')).toBe(false);
    });
  });

  describe('isAll', () => {
    test('should return true if value matches all predicates', () => {
      expect(isAll('hello', isString, (v) => v.length > 0)).toBe(true);
      expect(isAll(5, isNumber, (v) => v > 0)).toBe(true);
      expect(isAll('test', 'test')).toBe(true);
    });

    test('should return false if value does not match all predicates', () => {
      expect(isAll('hello', isString, isNumber)).toBe(false);
      expect(isAll(5, isNumber, (v) => v < 0)).toBe(false);
      expect(isAll('test', 'test', 'other')).toBe(false);
    });
  });

  describe('isType', () => {
    test('should return true for correct type strings', () => {
      expect(isType('hello', 'string')).toBe(true);
      expect(isType(123, 'number')).toBe(true);
      expect(isType(true, 'boolean')).toBe(true);
      expect(isType(() => {}, 'function')).toBe(true);
      expect(isType(undefined, 'undefined')).toBe(true);
      expect(isType([], 'array')).toBe(true);
      expect(isType(null, 'null')).toBe(true);
      expect(isType(new Date(), 'date')).toBe(true);
      expect(isType(/regex/, 'regexp')).toBe(true);
    });

    test('should return false for incorrect type strings', () => {
      expect(isType('hello', 'number')).toBe(false);
      expect(isType(123, 'string')).toBe(false);
      expect(isType([], 'object')).toBe(false);
      expect(isType(null, 'undefined')).toBe(false);
    });
  });

  describe('isTruthy', () => {
    test('should return true for truthy values', () => {
      expect(isTruthy(1)).toBe(true);
      expect(isTruthy('hello')).toBe(true);
      expect(isTruthy([])).toBe(true);
      expect(isTruthy({})).toBe(true);
      expect(isTruthy(true)).toBe(true);
    });

    test('should return false for falsy values', () => {
      expect(isTruthy(0)).toBe(false);
      expect(isTruthy('')).toBe(false);
      expect(isTruthy(null)).toBe(false);
      expect(isTruthy(undefined)).toBe(false);
      expect(isTruthy(false)).toBe(false);
      expect(isTruthy(NaN)).toBe(false);
    });
  });

  describe('isFalsy', () => {
    test('should return true for falsy values', () => {
      expect(isFalsy(0)).toBe(true);
      expect(isFalsy('')).toBe(true);
      expect(isFalsy(null)).toBe(true);
      expect(isFalsy(undefined)).toBe(true);
      expect(isFalsy(false)).toBe(true);
      expect(isFalsy(NaN)).toBe(true);
    });

    test('should return false for truthy values', () => {
      expect(isFalsy(1)).toBe(false);
      expect(isFalsy('hello')).toBe(false);
      expect(isFalsy([])).toBe(false);
      expect(isFalsy({})).toBe(false);
      expect(isFalsy(true)).toBe(false);
    });
  });

  describe('getType', () => {
    test('should return correct type strings', () => {
      expect(getType('hello')).toBe('string');
      expect(getType(123)).toBe('number');
      expect(getType(true)).toBe('boolean');
      expect(getType(() => {})).toBe('function');
      expect(getType(undefined)).toBe('undefined');
      expect(getType([])).toBe('array');
      expect(getType(null)).toBe('null');
      expect(getType({})).toBe('object');
      expect(getType(new Date())).toBe('date');
      expect(getType(/regex/)).toBe('regexp');
      expect(getType(Symbol())).toBe('symbol');
      expect(getType(BigInt(123))).toBe('bigint');
    });
  });
});
