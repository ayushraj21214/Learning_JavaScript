// Creating a function
function greet() {
    console.log("Hello Ayush");
}

greet(); // calling the function

// we can call the function multiple times as per our requirement
greet();
greet();
greet();

// Function with parameter
function greeting(name) {
    console.log("Hello " + name);
}

greeting("Ayush"); // Hello Ayush
greeting("Rahul"); // Hello Rahul
greeting("Aman"); // Hello Aman

// Example of function with parametre
function add(a, b) {        // a and b are parameter
    console.log(a + b);
}

add(10, 20); // 10 and 20 are arguments
add(50, 30); // 50 and 30 are arguments

// Functions with return value
function add1(a, b) {
    return a + b; // return sends the value back to the caller i.e. result 
}

let result = add1(10, 20); // calls the function and store the value returned by the function 
console.log(result);

// Example
function square(num) {
    return num * num;
}

let answer = square(5); // calls the square function and store the value
console.log(answer); 
console.log(square(3)); // prints the return value of the function

// Usage of fuction with return value
function add2(a, b) {
    return a + b;
}

let result1 = add2(10, 20);       // Stores function's returned value
let finalResult = result1 * 2;   // multiplies the function's returned value to 2
console.log(finalResult);

// Another example
function multiply(a, b) {
    return a * b;
}

let x = multiply(4, 5); 
let y = multiply(3, 2);
let result2 = x + y;

console.log(x);
console.log(y);
console.log(result2);

// Default Parameter - Used in absence of parameter
function Greet(name = "Student") {     // 'Student' is the default value of name 
    console.log("Hello " + name);
}

Greet("Ayush");     
Greet("Rahul");
Greet();             // takes default value as no argument has passed in the function

// Example of Default Parameter
function calculate(a, b = 10) {
    return a + b;
}

console.log(calculate(5));
console.log(calculate(5, 20));
console.log(calculate(5, 0));

// Function Expression - Storing a function inside a variable
const welcome = function() {    // function is assigned to the variable 'welcome'
    console.log("Hello");
};

welcome();   // Executing the function

// Example on function expression
const subtract = function(a, b) {     // function assignment
    return a - b;
};

let result3 = subtract(10, 10);      // function calling and storing the returned value
console.log(result3);

// function printing_details(){
//     console.log("My name is Ayush Raj");
//     console.log("I am 19 years old");
//     console.log("I am B.Tech CSE Student");
// }
// printing_details();
