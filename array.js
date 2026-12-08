// Array Declaration

let arrayName = ["value1", "value2", "value3"]; //syntax of array declaration 
let marks = [85, 90, 78, 92, 88];
let fruits = ["Apple", "Mango", "Banana"];
let numbers = [10, 20, 30, 40];
let prices = [99.5, 120.5, 50];
let data = ["Ayush", 19, true, 85.5]; // Array can contain different kinds of value too

// Accessing array elements

console.log(arrayName[2]); // One element 
console.log(marks[0], marks[2], marks[4]); // multiple element from same array 
console.log(numbers); // every element of the array
console.log(fruits[1],data[0]); // multiple element from different array 
console.log(marks,data); // multiple array simultaneously

// Updating array element
fruits[1] = "Grapes";
console.log(fruits[1]);

// Finding the length of an aray
console.log(fruits.length);
console.log(data.length);

// Adding elements to an array
fruits[3] = "Pineapple";
console.log(fruits);

// Adding elements using push
fruits.push("Papaya"); // adds element to the end of array
console.log(fruits);

// Removing elements using pop
fruits.pop();
console.log(fruits); // removes element from the end of array

// Example on Array
let subjects = ["JavaScript","C++","Data Structures","Discrete Mathematics","Digital Logic"];
console.log(subjects[0]); // prints first subject
console.log(subjects[2]); // prints third subject
console.log(subjects.length); // prints array length
subjects[1] = "Java"; // updates second element
console.log(subjects); // prints updated array