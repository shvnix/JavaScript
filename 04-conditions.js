// Conditional statements allow your program to execute different blocks of code depending on whether a condition is true or false.
// For example:
// Imagine a login system:
// - If the password is correct → Login successful.
// - Otherwise → Incorrect password.

let passwd = 1234;

if (passwd === 1234) {
  console.log("Login successful!");
} else {
  console.log("Wrong password");
}

// The if...else if...else statement

let marks = 85;

if (marks >= 90) {
  console.log("Grade A+");
} else if (marks >= 80) {
  console.log("Grade A");
} else if (marks >= 70) {
  console.log("Grade B");
} else if (marks >= 60) {
  console.log("Grade C");
} else if (marks >= 40) {
  console.log("Grade D");
} else {
  console.log("Fail");
}

// Build a calculator using the conditions.

let num1 = 10;
let num2 = 25;

let operator = "+";

if (operator === "+") {
  console.log(num1 + num2);
} else if (operator === "-") {
  console.log(num1 - num2);
} else if (operator === "*") {
  console.log(num1 * num2);
} else if (operator === "/") {
  console.log(num1 / num2);
} else {
  console.log("internal server error");
}

// Syntax:
/** 

if (condition) {
    // If true
} else if (second condition) {
    // Check after above condition is false exicuted if true
} else {
    // If false
}

**/

let username = "admin";
let password = 12345678;

if (username === "admin") {
  if (password === 12345678) {
    console.log("login successful!");
  } else {
    console.log("Incorrect password");
  }
} else {
  console.log("user not found!");
}

// The switch statement
// Suppose you are building a music application and want different actions depending on which menu option a user selects.
// You could use multiple else if statements, but switch is another useful approach.

// Syntax:
/** 
switch (expression) {
    case value1:
        // Code
        break;

    case value2:
        // Code
        break;

    default:
        // Default code
}
**/

let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  default:
    console.log("invalid day!");
}

// What is break?
// break stops execution of the switch statement.
// Why?
// Because without break, JavaScript continues executing the following cases. This behaviour is called fall-through.
// What is default?
// default executes when no case matches.

// Ternary operator //
// This is a shorter way of writing simple if...else statements.
// Syntax
// condition ? expressionIfTrue : expressionIfFalse;
let age = 22;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);

////////////////////////////////////////////////////////////////////////////////////////////////
// Practical project — ATM withdrawal checker
////////////////////////////////////////////////////////////////////////////////////////////////

let correctPin = 1234;
let enteredPin = 1234;

let balance = 5000;
let withdrawal = 2000;

if (enteredPin === correctPin) {
  if (withdrawal > 0) {
    if (balance >= withdrawal) {
      balance -= withdrawal;
      console.log("withdrawal successful");
      console.log("remaining balance ", balance);
    } else {
      console.log("Insufficient balance!");
    }
  } else {
    console.log("invalid withdrawal amount!");
  }
} else {
  console.log("Incorrect PIN!");
}

// Design a login system:-
/** 
* Create a program that checks:
- Username must be "shvnix".
- Password must be "shvnix123".
- If both are correct, print "Welcome!".
- If either is incorrect, print an appropriate error. **/

usrname = "shvnix";
pass = "shvnix123";

if (usrname === "shvnix" && pass === "shvnix123") {
  console.log("Welcome!");
} else {
  console.log("invalid user and password!");
}
