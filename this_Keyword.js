// this inside an object method
let studentThis = {
    name: "Rahul",

    introduce: function() {
        console.log(this.name);
    }
};

studentThis.introduce();

// this with multiple objects
let studentOneThis = {
    name: "Aman",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

let studentTwoThis = {
    name: "Raj",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

studentOneThis.greet();
studentTwoThis.greet();

// Reusing a method with another object
let personThis = {
    name: "Rahul",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

let anotherPersonThis = {
    name: "Aman"
};

personThis.greet.call(anotherPersonThis);

// this inside a regular function
function showThis() {
    console.log(this);
}

showThis();

// this inside a nested regular function
let employeeThis = {
    name: "Raj",

    work: function() {
        console.log(this.name);

        function innerWork() {
            console.log(this);
        }

        innerWork();
    }
};

employeeThis.work();