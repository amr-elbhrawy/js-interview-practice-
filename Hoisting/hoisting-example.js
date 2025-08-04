// Example 1: Variable Hoisting (var)
console.log(a); // undefined (not ReferenceError)
var a = 5;

// Example 2: Function Hoisting
greet(); // "Hello"
function greet() {
  console.log("Hello");
}

// Example 3: let/const are not hoisted the same way
// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 10;