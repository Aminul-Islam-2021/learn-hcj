var a; // variable declaration without initialization
let b; // variable declaration without initialization
const c = 10; // variable declaration with initialization. const must be initialized at the time of declaration

console.log(a); // Output: undefined
console.log(b); // Output: undefined
console.log(c); // Output: 10. without initialization, const will throw an error.Uncaught SyntaxError: Missing initializer in const declaration (at script.js:3:7)Understand this error

var a = 5; // variable declaration with initialization. var can be re-declared and updated
// let b = 15; // variable initialization. let can be updated but not re-declared.Uncaught SyntaxError: Identifier 'b' has already been declared (at script.js:11:5)
// c = 20; // This will throw an error because const cannot be updated

console.log(a); // Output: 5
console.log(b); // Output: undefined
console.log(c); // Output: 10

var a; // no problem
var a = 5; //
a = 10;
console.log(a);

// let b
// let b=15
// b=20
// console.log(b)
// const c

// Schopes of var, let and const

// var has function scope, meaning it is accessible within the function it is declared in. If declared outside of any function, it has global scope.

// let and const have block scope, meaning they are only accessible within the block (enclosed by curly braces {}) they are declared in. This includes functions, loops, and conditional statements.
