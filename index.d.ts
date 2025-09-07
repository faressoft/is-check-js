/**
 * Type definitions for is-check-js
 * @version 1.0.0
 */

// Basic type checking functions
export function isString(value: any): value is string;
export function isNumber(value: any): value is number;
export function isBoolean(value: any): value is boolean;
export function isFunction(value: any): value is Function;
export function isUndefined(value: any): value is undefined;
export function isNull(value: any): value is null;
export function isNil(value: any): value is null | undefined;
export function isArray<T = any>(value: any): value is T[];
export function isObject(value: any): value is Record<string, any>;
export function isObjectLike(value: any): value is object;
export function isDate(value: any): value is Date;
export function isRegExp(value: any): value is RegExp;
export function isSymbol(value: any): value is symbol;
export function isBigInt(value: any): value is bigint;

// Advanced validation functions
export function isEmpty(value: any): boolean;
export function isEmail(value: any): value is string;
export function isURL(value: any): value is string;
export function isPhoneNumber(value: any): value is string;
export function isJSON(value: any): value is string;
export function isPositive(value: any): value is number;
export function isNegative(value: any): value is number;
export function isZero(value: any): value is number;
export function isInteger(value: any): value is number;
export function isFloat(value: any): value is number;
export function isEven(value: any): value is number;
export function isOdd(value: any): value is number;
export function isCreditCard(value: any): boolean;
export function isIPv4(value: any): value is string;
export function isIPv6(value: any): value is string;
export function isHexColor(value: any): value is string;
export function isUUID(value: any): value is string;
export function isInRange(value: any, min: number, max: number): value is number;

// Utility functions
export function isAny(value: any, ...predicates: Array<((value: any) => boolean) | any>): boolean;
export function isAll(value: any, ...predicates: Array<((value: any) => boolean) | any>): boolean;
export function isType(value: any, type: string): boolean;
export function isTruthy(value: any): boolean;
export function isFalsy(value: any): boolean;
export function getType(value: any): string;

// Default export
declare const isCheck: {
  // Basic type checks
  isString: typeof isString;
  isNumber: typeof isNumber;
  isBoolean: typeof isBoolean;
  isFunction: typeof isFunction;
  isUndefined: typeof isUndefined;
  isNull: typeof isNull;
  isNil: typeof isNil;
  isArray: typeof isArray;
  isObject: typeof isObject;
  isObjectLike: typeof isObjectLike;
  isDate: typeof isDate;
  isRegExp: typeof isRegExp;
  isSymbol: typeof isSymbol;
  isBigInt: typeof isBigInt;
  
  // Advanced validation checks
  isEmpty: typeof isEmpty;
  isEmail: typeof isEmail;
  isURL: typeof isURL;
  isPhoneNumber: typeof isPhoneNumber;
  isJSON: typeof isJSON;
  isPositive: typeof isPositive;
  isNegative: typeof isNegative;
  isZero: typeof isZero;
  isInteger: typeof isInteger;
  isFloat: typeof isFloat;
  isEven: typeof isEven;
  isOdd: typeof isOdd;
  isCreditCard: typeof isCreditCard;
  isIPv4: typeof isIPv4;
  isIPv6: typeof isIPv6;
  isHexColor: typeof isHexColor;
  isUUID: typeof isUUID;
  isInRange: typeof isInRange;
  
  // Utility functions
  isAny: typeof isAny;
  isAll: typeof isAll;
  isType: typeof isType;
  isTruthy: typeof isTruthy;
  isFalsy: typeof isFalsy;
  getType: typeof getType;
};

export default isCheck;
