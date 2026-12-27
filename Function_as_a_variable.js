// Function declaration
function addNumbers(a, b) {
    return a + b;
}

// Assigning function to a variable
let storedFunction = addNumbers;

// Calling function through variable
console.log(storedFunction(10, 20));

// Assigning function to another variable
let anotherFunction = addNumbers;

console.log(anotherFunction(50, 25));

// Passing function as an argument
function greetUser() {
    console.log("Hello, welcome!");
}

function executeFunction(callback) {
    callback();
}

executeFunction(greetUser);

// Passing function with parameters
function showMessage(message) {
    console.log(message);
}

function executeMessage(callback) {
    callback("Learning JavaScript");
}

executeMessage(showMessage);