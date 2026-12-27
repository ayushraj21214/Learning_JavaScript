// Parent class
class AnimalInheritance {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(this.name + " is eating");
    }
}

// Child class
class DogInheritance extends AnimalInheritance {
}

let dogInheritance = new DogInheritance("Tommy");

console.log(dogInheritance.name);
dogInheritance.eat();

// Child class with its own method
class DogWithBark extends AnimalInheritance {
    bark() {
        console.log(this.name + " is barking");
    }
}

let dogBark = new DogWithBark("Bruno");

dogBark.eat();
dogBark.bark();

// Child class with its own constructor
class AnimalConstructor {
    constructor(name) {
        this.name = name;
    }
}

class DogConstructor extends AnimalConstructor {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}

let dogDetails = new DogConstructor("Tommy", "German Shepherd");

console.log(dogDetails.name);
console.log(dogDetails.breed);

// Method overriding
class AnimalOverride {
    speak() {
        console.log("Animal makes a sound");
    }
}

class DogOverride extends AnimalOverride {
    speak() {
        console.log("Dog barks");
    }
}

let dogSpeak = new DogOverride();
dogSpeak.speak();

// Calling parent method with super
class AnimalSuper {
    speak() {
        console.log("Animal makes a sound");
    }
}

class DogSuper extends AnimalSuper {
    speak() {
        super.speak();
        console.log("Dog barks");
    }
}

let dogSuperObject = new DogSuper();
dogSuperObject.speak();

// instanceof operator
class VehicleInstance {
}

class CarInstance extends VehicleInstance {
}

let carInstance = new CarInstance();

console.log(carInstance instanceof CarInstance);
console.log(carInstance instanceof VehicleInstance);