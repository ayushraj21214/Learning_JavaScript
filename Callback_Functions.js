// Named callback function
function greetCallback(name) {
    console.log("Hello " + name);
}

function welcomeUser(callback) {
    console.log("Welcome to JavaScript");
    callback("Rahul");
}

welcomeUser(greetCallback);

// Anonymous callback function
function calculateCallback(callback) {
    let result = callback(10, 20);
    console.log(result);
}

calculateCallback(function(a, b) {
    return a + b;
});

// Callback with forEach()
let numbersCallback = [10, 20, 30, 40];

numbersCallback.forEach(function(number) {
    console.log(number);
});

// Callback with index
let fruitsCallback = ["Apple", "Banana", "Mango"];

fruitsCallback.forEach(function(fruit, index) {
    console.log(index, fruit);
});

// Callback using setTimeout()
setTimeout(function() {
    console.log("Message after 2 seconds");
}, 2000);

// Passing a function without calling it
function sayHello() {
    console.log("Hello!");
}

function runCallback(callback) {
    callback();
}

runCallback(sayHello);

// Returning a function
function outerCallback() {
    console.log("Outer function");

    return function() {
        console.log("Inner function");
    };
}

let returnedCallback = outerCallback();
returnedCallback();