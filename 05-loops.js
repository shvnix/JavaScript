// Loops in JavaScript
// Loops allow you to execute the same block of code repeatedly without writing it again and again.
// for example:-
/**
 *Loops are continues running again and again untill the condition got true.
 *Without loops, you would need to write:

console.log(1);
console.log(2);
console.log(3);
// ... 997 more lines
console.log(1000);


Loops are used in:
- Processing thousands of database records.
- Displaying lists of products.
- Searching through arrays.
- Processing API responses.
- Building games and animations.
- Repeating background tasks.

JavaScript has several types of loops.

1. The for loop
The for loop is commonly used when you know how many times you want to execute something.

for (initialization; condition; increment) {
    // Code to execute
}

Let's understand each part:
-:Part-	Purpose:-
Initialization-	Creates or initializes the counter
Condition-	Determines whether the loop continues
Increment-	Updates the counter after each iteration

**/
// example:-

for (let i = 1; i <= 5; i++) {
console.log(i);
}

// Decrement:-
for (let i = 5; i >= 1; i--) {
console.log(i);
}

// print the table of 19;
console.log('\nTable of 19')
for (let table19 = 19; table19 <= 190; table19 += 19) {
console.log(table19);
}

// print the sum numbers 1 to 1000
// loops make this easy
for ( sumNum = 1; sumNum <= 1000; sumNum++){
sumNum % 2 === 0 && console.log(sumNum);
}


/**
2. The while loop
The while loop executes code as long as its condition remains true.
Unlike a typical for loop, initialization and updating are written separately.

*Syntax:

initialization;

while (condition) {
    // Code to execute

    // Update
}
**/
