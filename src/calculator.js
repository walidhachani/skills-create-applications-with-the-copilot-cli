#!/usr/bin/env node
'use strict';

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  if (right === 0) {
    throw new RangeError('Cannot divide by zero.');
  }
  return left / right;
}

const operations = {
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
};

function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Operands must be finite numbers.');
  }

  const operation = operations[operator];
  if (!operation) {
    throw new Error(`Unsupported operation: ${operator}`);
  }

  return operation(left, right);
}

function main(args) {
  if (args.length !== 3) {
    console.error('Usage: node src/calculator.js <number> <+|-|*|/> <number>');
    process.exitCode = 1;
    return;
  }

  const [leftText, operator, rightText] = args;
  if (leftText.trim() === '' || rightText.trim() === '') {
    console.error('Error: operands must be finite numbers.');
    process.exitCode = 1;
    return;
  }

  const left = Number(leftText);
  const right = Number(rightText);

  try {
    console.log(calculate(left, operator, right));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { add, subtract, multiply, divide, calculate };

if (require.main === module) {
  main(process.argv.slice(2));
}
