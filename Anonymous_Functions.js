// Anonymous function expression
let greetAnonymous = function() {
    console.log("Hello!");
};

greetAnonymous();

// Anonymous function with parameters
let addAnonymous = function(a, b) {
    return a + b;
};

console.log(addAnonymous(10, 20));

// Anonymous function as callback
let numbersAnonymous = [10, 20, 30, 40];

numbersAnonymous.forEach(function(number) {
    console.log(number);
});

// Anonymous function with map()
let pricesAnonymous = [100, 200, 300];

let updatedPricesAnonymous = pricesAnonymous.map(function(price) {
    return price + 50;
});

console.log(updatedPricesAnonymous);

// Anonymous function with filter()
let agesAnonymous = [12, 16, 18, 21, 25];

let adultsAnonymous = agesAnonymous.filter(function(age) {
    return age >= 18;
});

console.log(adultsAnonymous);

// Anonymous function with setTimeout()
setTimeout(function() {
    console.log("Anonymous function executed");
}, 1000);