'use strict';

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { add, subtract, multiply, divide, calculate } = require('../calculator');

describe('basic arithmetic operations', () => {
  it('adds numbers', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-2, 3), 1);
    assert.equal(add(0, 0), 0);
  });

  it('subtracts numbers', () => {
    assert.equal(subtract(10, 4), 6);
    assert.equal(subtract(4, 10), -6);
    assert.equal(subtract(5, 5), 0);
  });

  it('multiplies numbers', () => {
    assert.equal(multiply(45, 2), 90);
    assert.equal(multiply(-3, 4), -12);
    assert.equal(multiply(0, 8), 0);
  });

  it('divides numbers', () => {
    assert.equal(divide(20, 5), 4);
    assert.equal(divide(1, 2), 0.5);
    assert.equal(divide(-9, 3), -3);
    assert.equal(divide(0, 5), 0);
  });

  it('rejects division by zero', () => {
    assert.throws(() => divide(1, 0), {
      name: 'RangeError',
      message: 'Cannot divide by zero.',
    });
    assert.throws(() => divide(1, -0), RangeError);
  });
});

describe('calculate', () => {
  it('evaluates the examples shown in the image', () => {
    assert.equal(calculate(2, '+', 3), 5);
    assert.equal(calculate(10, '-', 4), 6);
    assert.equal(calculate(45, '*', 2), 90);
    assert.equal(calculate(20, '/', 5), 4);
  });

  it('rejects unsupported operations', () => {
    assert.throws(() => calculate(1, '%', 2), {
      name: 'Error',
      message: 'Unsupported operation: %',
    });
  });

  it('rejects non-finite operands', () => {
    assert.throws(() => calculate(Number.NaN, '+', 1), {
      name: 'TypeError',
      message: 'Operands must be finite numbers.',
    });
    assert.throws(() => calculate(1, '*', Number.POSITIVE_INFINITY), TypeError);
  });

  it('rejects division by zero', () => {
    assert.throws(() => calculate(20, '/', 0), RangeError);
  });
});
