// Regular function
function addRegular(a, b) {
    return a + b;
}

console.log(addRegular(10, 20));

// Basic arrow function
const addArrow = (a, b) => {
    return a + b;
};

console.log(addArrow(10, 20));

// Arrow function with implicit return
const multiplyArrow = (a, b) => a * b;

console.log(multiplyArrow(5, 4));

// Arrow function with one parameter
const squareArrow = number => number * number;

console.log(squareArrow(5));

// Arrow function without parameters
const greetArrow = () => console.log("Hello JavaScript");

greetArrow();

// Arrow function with array map()
let numbersArrow = [1, 2, 3, 4, 5];

let doubledArrow = numbersArrow.map(number => number * 2);

console.log(doubledArrow);

// Arrow function as callback
let numbersCallbackArrow = [10, 20, 30];

numbersCallbackArrow.forEach(number => {
    console.log(number);
});

// Regular method and arrow function this
let carArrow = {
    brand: "Toyota",

    regularMethod: function() {
        console.log(this.brand);
    },

    arrowMethod: () => {
        console.log(this.brand);
    }
};

carArrow.regularMethod();
carArrow.arrowMethod();

// Arrow function inside regular method
let employeeArrow = {
    name: "Rahul",

    introduce: function() {
        const showName = () => {
            console.log(this.name);
        };

        showName();
    }
};

employeeArrow.introduce();