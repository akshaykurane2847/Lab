// Import module
const math = require('./mathModule');

console.log("Program Start");

// Using module functions
console.log("Addition:", math.add(5, 3));
console.log("Multiplication:", math.multiply(5, 3));

// Demonstrating Event Loop
setTimeout(() => {
    console.log("This message is displayed after 2 seconds");
}, 2000);

console.log("Program End");