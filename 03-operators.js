// Operators are symbols or keywords that tell JavaScript to perform an operation on values.
// 1. Arithmetic operators
let a = 81;
let b = 9;

console.log(a+b); // Addition
console.log(a-b); // Subtraction
console.log(a*b); // Multiplication
console.log(a/b); // Division
console.log(a%b); // Remainder
let num1 = 2;
let num2 = 3;
console.log(num1 ** num2); // Exponentiation
num1 ++; // Increment
console.log(num1);
num1 --; // Decrement
console.log(num1);

let x = 5;

console.log(x++); // 5
console.log(x);   // 6

let y = 5;

console.log(++y); // 6
console.log(y);   // 6

// write a program to check the even or odd
let num = 1;
if (num % 2 === 0) {
    console.log('number is Even');
} else {
    console.log('number is Odd');
}