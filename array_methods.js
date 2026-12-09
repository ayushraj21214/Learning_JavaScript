// 1. Push() - Adds element at the end
let fruits = ["Apple", "Banana"];
fruits.push("Mango");
console.log(fruits);

// 2. Pop() - Removes element from the end
let fruits1 = ["Apple", "Banana", "Mango"];
fruits1.pop();
console.log(fruits1);

// 3. Unshift - Adds element at the beginning
let fruits2 = ["Apple", "Banana"];
fruits2.unshift("Mango");
console.log(fruits2);

// 4. Shift - Removes element from the beginning
let fruits3 = ["Apple", "Banana", "Mango"];
fruits3.shift();
console.log(fruits3);

// Examples on Push(), Pop(), Unshift() and Shift()
let numbers = [10, 20, 30, 40];
numbers.push(50); // [10, 20, 30, 40, 50]
numbers.shift(); // [20, 30, 40, 50]
numbers.unshift(5); // [5, 20, 30, 40, 50]
numbers.pop(); // [5, 20, 30, 40]
console.log(numbers); // [5, 20, 30, 40]

 