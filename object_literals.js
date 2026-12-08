let student = {              
    name: "Ayush",          
    age: 19,
    course: "B.Tech",
    college: "GNIT",
    city: "Noida"
};

// Accessing object properties

// 1. Dot Notation
console.log(student.name);
console.log(student.age);

// 2. Bracket Notation
console.log(student["name"]);
console.log(student["age"]);

// Another use of Bracket Notation
let property1 = "name";
console.log(student[property1]);

let property2 = "course";
console.log(student[property2]);

// Displaying/Accessing object properties
console.log(student); 

// Adding new properties
student.semester = 3;
console.log(student);

// Updating existing properties
student.age = 20;
console.log(student);

// Deleting properties
delete student.college;
console.log(student);


// Object can contain function also
let student1 = {
    name: "Ayush",
    age: 19,

    greet: function() {
        console.log("Hello, I am Ayush");
    }
};
student1.greet(); // Calling the greet function

// Practical usage of Object - Student Management System
let student2 = {
    id: 250092,
    name: "Ayush",
    age: 19,
    course: "B.Tech CSE",
    marks: 85
};
student2.marks = 90;
console.log(student2.id);
console.log(student2.marks);

// Another Object example
let car = {

    brand : "toyota",
    model : "fortuner",
    year : 2024,
};

console.log(car.brand);
 console.log(car.model);
 car.year = 2025; // Updated year

car.colour = "black"; // Added new property
console.log(car);

let car1 = {
    brand: "Toyota"
};
let colour = "Black";
car1.colour = colour; // access the variable colour and assign it as a car(object) property 
console.log(car1);    