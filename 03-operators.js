// Operators are symbols or keywords that tell JavaScript to perform an operation on values.
// 1. Arithmetic operators
// These operators perform mathematical calculations.

let a = 81;
let b = 9;

console.log(a + b); // Addition
console.log(a - b); // Subtraction
console.log(a * b); // Multiplication
console.log(a / b); // Division
console.log(a % b); // Remainder
let num1 = 2;
let num2 = 3;
console.log(num1 ** num2); // Exponentiation (power of)
num1++; // Increment by 1
console.log(num1);
num1--; // Decrement by 1
console.log(num1);

let x = 5;

console.log(x++); // 5
console.log(x); // 6

let y = 5;

console.log(++y); // 6
console.log(y); // 6

// write a program to check the even or odd
let num = 1;
if (num % 2 === 0) {
  console.log("number is Even");
} else {
  console.log("number is Odd");
}

// 3. Assignment operators.
// Assignment operators assign or update values in variables.

a = 10; // assign 10 it's Assignment operator.
b = 5; // assign 10

a += b; // adds the value means now a = a + b
console.log(a);

a -= b;
console.log(a); // now it is again a = 10 cause the a = a - b

a *= b; // a = a * b
console.log(a);

a /= b; // now it is again 10 cause a = a / b
console.log(a);

a %= 2; // a = a % 2 means Remainder of 2
console.log(a);

a = 10;

a **= 2; // power of a^2 means 10^2 = 100
console.log(a);

// 4. Comparison operators
// Comparison operators compare two values and return a Boolean: true or false.

/* ==	Equal (with type conversion)	5 == "5"
 * ===	Strictly equal	5 === "5"
 * !=	Not equal (with conversion)	5 != "6"
 * !==	Strictly not equal	5 !== "5"
 * >	Greater than	10 > 5
 * <	Less than	5 < 10
 * >=	Greater than or equal	10 >= 10
 * <=	Less than or equal	5 <= 10 */

// 5. Logical operators
// Logical operators allow you to combine multiple conditions.
/*
| && | AND | Both conditions must be true |
| || | OR | At least one condition must be true |
| ! | NOT | Reverses the Boolean value |
*/

let age = 22;
let hasLicense = true;

console.log(age >= 18 && hasLicense);

let isAdmin = false;
let isOwner = true;

console.log(isAdmin || isOwner);

let isLoggedIn = true;

console.log(!isLoggedIn);
