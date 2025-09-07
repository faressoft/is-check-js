/**
 * Tests for advanced validation functions
 */

import {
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
} from '../index.js';

describe('Advanced Validation Functions', () => {
  describe('isEmpty', () => {
    test('should return true for empty values', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty('')).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
      expect(isEmpty(new Map())).toBe(true);
      expect(isEmpty(new Set())).toBe(true);
    });

    test('should return false for non-empty values', () => {
      expect(isEmpty('hello')).toBe(false);
      expect(isEmpty([1])).toBe(false);
      expect(isEmpty({ a: 1 })).toBe(false);
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
    });
  });

  describe('isEmail', () => {
    test('should return true for valid email addresses', () => {
      expect(isEmail('test@example.com')).toBe(true);
      expect(isEmail('user.name@domain.co.uk')).toBe(true);
      expect(isEmail('user+tag@example.org')).toBe(true);
    });

    test('should return false for invalid email addresses', () => {
      expect(isEmail('invalid')).toBe(false);
      expect(isEmail('@example.com')).toBe(false);
      expect(isEmail('user@')).toBe(false);
      expect(isEmail('user@domain')).toBe(false);
      expect(isEmail(123)).toBe(false);
      expect(isEmail(null)).toBe(false);
    });
  });

  describe('isURL', () => {
    test('should return true for valid URLs', () => {
      expect(isURL('https://example.com')).toBe(true);
      expect(isURL('http://localhost:3000')).toBe(true);
      expect(isURL('ftp://files.example.com')).toBe(true);
    });

    test('should return false for invalid URLs', () => {
      expect(isURL('not-a-url')).toBe(false);
      expect(isURL('example.com')).toBe(false);
      expect(isURL(123)).toBe(false);
      expect(isURL(null)).toBe(false);
    });
  });

  describe('isPhoneNumber', () => {
    test('should return true for valid phone number formats', () => {
      expect(isPhoneNumber('1234567890')).toBe(true);
      expect(isPhoneNumber('+1 (555) 123-4567')).toBe(true);
      expect(isPhoneNumber('555-123-4567')).toBe(true);
    });

    test('should return false for invalid phone numbers', () => {
      expect(isPhoneNumber('123')).toBe(false);
      expect(isPhoneNumber('not-a-phone')).toBe(false);
      expect(isPhoneNumber(123)).toBe(false);
      expect(isPhoneNumber(null)).toBe(false);
    });
  });

  describe('isJSON', () => {
    test('should return true for valid JSON strings', () => {
      expect(isJSON('{}')).toBe(true);
      expect(isJSON('[]')).toBe(true);
      expect(isJSON('{"name": "John", "age": 30}')).toBe(true);
      expect(isJSON('null')).toBe(true);
      expect(isJSON('123')).toBe(true);
    });

    test('should return false for invalid JSON', () => {
      expect(isJSON('{invalid}')).toBe(false);
      expect(isJSON('undefined')).toBe(false);
      expect(isJSON(123)).toBe(false);
      expect(isJSON(null)).toBe(false);
    });
  });

  describe('Number validation functions', () => {
    describe('isPositive', () => {
      test('should return true for positive numbers', () => {
        expect(isPositive(1)).toBe(true);
        expect(isPositive(0.1)).toBe(true);
        expect(isPositive(Infinity)).toBe(true);
      });

      test('should return false for non-positive values', () => {
        expect(isPositive(0)).toBe(false);
        expect(isPositive(-1)).toBe(false);
        expect(isPositive('1')).toBe(false);
      });
    });

    describe('isNegative', () => {
      test('should return true for negative numbers', () => {
        expect(isNegative(-1)).toBe(true);
        expect(isNegative(-0.1)).toBe(true);
        expect(isNegative(-Infinity)).toBe(true);
      });

      test('should return false for non-negative values', () => {
        expect(isNegative(0)).toBe(false);
        expect(isNegative(1)).toBe(false);
        expect(isNegative('-1')).toBe(false);
      });
    });

    describe('isZero', () => {
      test('should return true for zero', () => {
        expect(isZero(0)).toBe(true);
        expect(isZero(-0)).toBe(true);
      });

      test('should return false for non-zero values', () => {
        expect(isZero(1)).toBe(false);
        expect(isZero(-1)).toBe(false);
        expect(isZero('0')).toBe(false);
      });
    });

    describe('isInteger', () => {
      test('should return true for integers', () => {
        expect(isInteger(1)).toBe(true);
        expect(isInteger(0)).toBe(true);
        expect(isInteger(-1)).toBe(true);
      });

      test('should return false for non-integers', () => {
        expect(isInteger(1.5)).toBe(false);
        expect(isInteger('1')).toBe(false);
        expect(isInteger(null)).toBe(false);
      });
    });

    describe('isFloat', () => {
      test('should return true for floats', () => {
        expect(isFloat(1.5)).toBe(true);
        expect(isFloat(3.14)).toBe(true);
        expect(isFloat(-2.7)).toBe(true);
      });

      test('should return false for integers and non-numbers', () => {
        expect(isFloat(1)).toBe(false);
        expect(isFloat('1.5')).toBe(false);
        expect(isFloat(null)).toBe(false);
      });
    });

    describe('isEven', () => {
      test('should return true for even numbers', () => {
        expect(isEven(0)).toBe(true);
        expect(isEven(2)).toBe(true);
        expect(isEven(-4)).toBe(true);
      });

      test('should return false for odd numbers and non-integers', () => {
        expect(isEven(1)).toBe(false);
        expect(isEven(3)).toBe(false);
        expect(isEven(1.5)).toBe(false);
      });
    });

    describe('isOdd', () => {
      test('should return true for odd numbers', () => {
        expect(isOdd(1)).toBe(true);
        expect(isOdd(3)).toBe(true);
        expect(isOdd(-5)).toBe(true);
      });

      test('should return false for even numbers and non-integers', () => {
        expect(isOdd(0)).toBe(false);
        expect(isOdd(2)).toBe(false);
        expect(isOdd(1.5)).toBe(false);
      });
    });
  });

  describe('isCreditCard', () => {
    test('should return true for valid credit card numbers', () => {
      expect(isCreditCard('4111111111111111')).toBe(true); // Valid Visa
      expect(isCreditCard('5555555555554444')).toBe(true); // Valid Mastercard
    });

    test('should return false for invalid credit card numbers', () => {
      expect(isCreditCard('1234567890123456')).toBe(false);
      expect(isCreditCard('123')).toBe(false);
      expect(isCreditCard('not-a-card')).toBe(false);
    });
  });

  describe('IP address validation', () => {
    describe('isIPv4', () => {
      test('should return true for valid IPv4 addresses', () => {
        expect(isIPv4('192.168.1.1')).toBe(true);
        expect(isIPv4('0.0.0.0')).toBe(true);
        expect(isIPv4('255.255.255.255')).toBe(true);
      });

      test('should return false for invalid IPv4 addresses', () => {
        expect(isIPv4('256.1.1.1')).toBe(false);
        expect(isIPv4('192.168.1')).toBe(false);
        expect(isIPv4('not-an-ip')).toBe(false);
      });
    });

    describe('isIPv6', () => {
      test('should return true for valid IPv6 addresses', () => {
        expect(isIPv6('2001:0db8:85a3:0000:0000:8a2e:0370:7334')).toBe(true);
        expect(isIPv6('::1')).toBe(true);
        expect(isIPv6('::')).toBe(true);
      });

      test('should return false for invalid IPv6 addresses', () => {
        expect(isIPv6('192.168.1.1')).toBe(false);
        expect(isIPv6('not-an-ip')).toBe(false);
        expect(isIPv6('xyz::123')).toBe(false);
      });
    });
  });

  describe('isHexColor', () => {
    test('should return true for valid hex colors', () => {
      expect(isHexColor('#fff')).toBe(true);
      expect(isHexColor('#000000')).toBe(true);
      expect(isHexColor('#ff5733')).toBe(true);
    });

    test('should return false for invalid hex colors', () => {
      expect(isHexColor('fff')).toBe(false);
      expect(isHexColor('#gg0000')).toBe(false);
      expect(isHexColor('not-a-color')).toBe(false);
    });
  });

  describe('isUUID', () => {
    test('should return true for valid UUIDs', () => {
      expect(isUUID('123e4567-e89b-12d3-a456-426614174000')).toBe(true);
      expect(isUUID('550e8400-e29b-41d4-a716-446655440000')).toBe(true);
    });

    test('should return false for invalid UUIDs', () => {
      expect(isUUID('not-a-uuid')).toBe(false);
      expect(isUUID('123e4567-e89b-12d3-a456')).toBe(false);
      expect(isUUID('123e4567-e89b-12d3-a456-42661417400g')).toBe(false);
    });
  });

  describe('isInRange', () => {
    test('should return true for values in range', () => {
      expect(isInRange(5, 0, 10)).toBe(true);
      expect(isInRange(0, 0, 10)).toBe(true);
      expect(isInRange(10, 0, 10)).toBe(true);
    });

    test('should return false for values out of range', () => {
      expect(isInRange(-1, 0, 10)).toBe(false);
      expect(isInRange(11, 0, 10)).toBe(false);
      expect(isInRange('5', 0, 10)).toBe(false);
    });
  });
});
