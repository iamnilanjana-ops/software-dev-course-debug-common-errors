// src/fix-errors.js

// --------------------
// Program A
// Error Type: Syntax error (missing closing quote in the original).
// Fix: added the missing closing quote and closing parenthesis.
console.log("Welcome to the bootcamp");

// --------------------
// Program B
// Error Type: Runtime error - the array contained a non-numeric string "eight".
// Fix: replace "eight" with numeric 8 OR handle non-numeric entries defensively.

// Quick fixed array (simple fix required by the assignment)
let numbersFixed = [2, 4, 8]; // "eight" replaced with 8
for (let i = 0; i < numbersFixed.length; i++) {
  let doubled = numbersFixed[i] * 2;
  console.log(doubled);
}

// Defensive alternative (keeps original array but safely handles non-numbers)
let numbersOriginal = [2, 4, "eight"];
for (let i = 0; i < numbersOriginal.length; i++) {
  const value = Number(numbersOriginal[i]);
  if (Number.isNaN(value)) {
    console.log(`Skipping non-numeric value at index ${i}:`, numbersOriginal[i]);
    continue;
  }
  console.log(value * 2);
}

// --------------------
// Program C
// Error Type: Logic error in prime checker
// Original bug: function returned true when a divisor was found (should return false).
// Fix: return false when divisor found; return true otherwise. Also use sqrt optimization.
function isPrime(num) {
  if (num < 2) return false;
  // Only need to test up to sqrt(num)
  for (let i = 2; i <= Math.floor(Math.sqrt(num)); i++) {
    if (num % i === 0) {
      // Found a divisor -> not prime
      return false;
    }
  }
  // No divisors found -> prime
  return true;
}

// Verification logs
console.log("isPrime(7) =>", isPrime(7));   // expected true
console.log("isPrime(10) =>", isPrime(10)); // expected false

// Quick assert style checks (will throw on failure)
try {
  const assert = require('assert');
  assert.strictEqual(isPrime(7), true);
  assert.strictEqual(isPrime(10), false);
  console.log("All automated checks passed ✅");
} catch (err) {
  console.error("Automated check failed:", err.message);
}
