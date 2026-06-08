// ========== Question 1: String Operations ==========
console.log("=== String Operations ===");

let userString = prompt("Enter a string:");

// 1. Uppercase me convert
let upperCaseText = userString.toUpperCase();

// 2. Characters count karna
let charCount = userString.length;

// 3. Spaces ko underscore se replace
let withUnderscores = userString.replaceAll(" ", "_");

console.log("Original:", userString);
console.log("Uppercase:", upperCaseText);
console.log("Character count:", charCount);
console.log("Spaces replaced:", withUnderscores);


// ========== Question 2: Decimal Number Rounding ==========
console.log("\n=== Decimal Number Rounding ===");

let inputNum = prompt("Enter a decimal number:");
let num = parseFloat(inputNum);

// 1. Nearest integer me round
let nearestInteger = Math.round(num);

// 2. 2 decimal places tak round
let twoDecimals = num.toFixed(2);

console.log("Original number:", num);
console.log("Nearest integer:", nearestInteger);
console.log("2 decimal places:", twoDecimals);