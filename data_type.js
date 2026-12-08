
let name = "Ayush";
let isStudent = true;

console.log(name,isStudent); 
// Primitive Data Type        
// Numbers
let price = 99.50;
let temperature = -5;

console.log(price);
console.log(temperature);

//String
let city1 = 'Hajipur'; // For string we can use Single Quotation mark
let city2 = "Noida"; // Double Quotation mark
let city3 = `Delhi`; // Back ticks
console.log(city1,city2,city3);

// Number written inside quotation mark becomes a string 
let a = 100; //number 
let b = "100" //String

console.log(typeof(a));
console.log(typeof(b));

// Boolean
let age = 19;
let canVote = age >= 18;
console.log(canVote);

// Undefined 
let marks; // marks is declared but not assigned a value 
console.log(marks);

// Null
let selectedStudent = null;
console.log(selectedStudent); 

// BigInt
let bigNumber = 12345678901234567890n;
console.log(bigNumber); 

// Symbol
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 === id2);

// Non-Primitive Data Type
// Object
let student = {
    name: "Ayush",
    age: 19,
    course: "B.Tech",
    college: "GNIT",
    semester: "3rd",
    city: "Noida"
};

// Array
let fruits = ["Apple", "Mango", "Banana"];
let num = [ 1 , 2 , 3 , 4 , 5 ];
let intro = ["Ayush", 19, "B.Tech", "GNIT-IPU"]; 

// Function
function greet() {
    console.log("Hello!");
}

// Cheaking data type 
console.log(typeof name); //string
console.log(typeof isStudent); //boolean
console.log(typeof price); //number
console.log(typeof city1); //string
console.log(typeof age); //number
console.log(typeof canVote); //boolean
console.log(typeof marks); //undefined
console.log(typeof selectedStudent); // typeof null returns object
console.log(typeof bigNumber); //bigint
console.log(typeof id1); //symbol
console.log(typeof student); //object
console.log(typeof intro); //object
console.log(typeof greet); //function