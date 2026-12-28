// var
var age = 19;
age = 20; // age got updated
console.log(age);

var num = 10;
var num = 15; // redefinition/redeclaration is allowed in var in same scope
console.log(num);

// let
let number = 19;
number = 20; //number got updated
console.log(age);

// let number = 30;  // redefinition/redeclaration is not allowed in let in same scope

// const
const pi = 3.14;
console.log(pi);
// pi = 3.1315; // we can't reassign a new value to const variable 
// const pi // const must be initialised when declared

// Declaration vs Initialisation vs Assignment
let marks; // Declaration
marks = 90; // Assignment
let name = "Ayush"; // Initialization

// Example
let currentPlayer = "X";
const boardSize = 3;
var totalMoves = 0;

currentPlayer = "O";
totalMoves = 1;

console.log(currentPlayer);
console.log(boardSize);
console.log(totalMoves);