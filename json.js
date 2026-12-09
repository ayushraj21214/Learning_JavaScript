// JSON - JavaScript Object Notation
let game = {
    "player1": "X",
    "player2": "O",
    "turn": "X",
    "gameOver": false
}

//  JSON.stringify() - Changing JavaScript Object to JSON string
let player = {
    name: "Ayush",
    symbol: "X"
};

let result = JSON.stringify(player);
console.log(result);

// Typeof JSON = String
let student = {
    name: "Rahul",
    age: 20
};

let data = JSON.stringify(student);
console.log(typeof data); // string

// JSON.parse() - Changing JSON string to JavaScript Object
let data1 = '{"name":"Rahul","age":20}';

let student1 = JSON.parse(data1);

console.log(student1.name);
console.log(student1.age);
console.log(typeof student1); // Object
console.log(student1);
