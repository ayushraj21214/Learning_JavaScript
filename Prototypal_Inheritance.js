// Creating a prototype object
let personPrototype = {
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};

// Creating an object using prototype
let personOne = Object.create(personPrototype);

personOne.name = "Rahul";
personOne.greet();

// Sharing prototype between objects
let personTwo = Object.create(personPrototype);

personTwo.name = "Aman";

personOne.greet();
personTwo.greet();

// Checking an object's prototype
console.log(Object.getPrototypeOf(personOne) === personPrototype);

// Accessing prototype using __proto__
console.log(personOne.__proto__ === personPrototype);

// Prototype chain - First level
let animalPrototype = {
    eat: function() {
        console.log(this.name + " is eating");
    }
};

let dogPrototype = Object.create(animalPrototype);

dogPrototype.name = "Tommy";
dogPrototype.bark = function() {
    console.log(this.name + " is barking");
};

dogPrototype.bark();
dogPrototype.eat();

// Prototype chain - Multiple levels
let animalChain = {
    eat: function() {
        console.log("Animal is eating");
    }
};

let dogChain = Object.create(animalChain);

dogChain.bark = function() {
    console.log("Dog is barking");
};

let puppyChain = Object.create(dogChain);

puppyChain.name = "Bruno";

puppyChain.bark();
puppyChain.eat();

// Property lookup and overriding
let prototypeA = {
    message: function() {
        console.log("Hello from A");
    }
};

let prototypeB = Object.create(prototypeA);

prototypeB.message = function() {
    console.log("Hello from B");
};

let prototypeC = Object.create(prototypeB);

prototypeC.message();

// Deleting an own property
delete prototypeB.message;

prototypeC.message();

// Class prototype relationship
class AnimalClassPrototype {
    eat() {
        console.log("Animal is eating");
    }
}

let animalObject = new AnimalClassPrototype();

console.log(
    Object.getPrototypeOf(animalObject) === AnimalClassPrototype.prototype
);