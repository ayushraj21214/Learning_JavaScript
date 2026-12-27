// if statement
let ageIf = 20;

if (ageIf >= 18) {
    console.log("Eligible to vote");
}

// if-else statement
let numberIfElse = 7;

if (numberIfElse % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

// else-if statement
let marksElseIf = 75;

if (marksElseIf >= 90) {
    console.log("Grade A");
} else if (marksElseIf >= 75) {
    console.log("Grade B");
} else if (marksElseIf >= 60) {
    console.log("Grade C");
} else {
    console.log("Grade D");
}

// Nested if statement
let ageNested = 20;
let hasLicense = true;

if (ageNested >= 18) {
    if (hasLicense) {
        console.log("Can drive");
    }
}

// Logical AND operator
let ageAnd = 20;
let hasIdAnd = true;

if (ageAnd >= 18 && hasIdAnd) {
    console.log("Entry allowed");
}

// Logical OR operator
let hasEmailOr = false;
let hasPhoneOr = true;

if (hasEmailOr || hasPhoneOr) {
    console.log("Contact available");
}

// Logical NOT operator
let isRainingNot = false;

if (!isRainingNot) {
    console.log("No rain");
}

// switch statement
let daySwitch = 3;

switch (daySwitch) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// for loop
for (let iFor = 1; iFor <= 5; iFor++) {
    console.log(iFor);
}

// Reverse for loop
for (let iReverse = 5; iReverse >= 1; iReverse--) {
    console.log(iReverse);
}

// Increment by 2
for (let iStep = 0; iStep <= 10; iStep += 2) {
    console.log(iStep);
}

// Even numbers using for loop
for (let iEven = 1; iEven <= 10; iEven++) {
    if (iEven % 2 === 0) {
        console.log(iEven);
    }
}

// break - Stops the loop
for (let iBreak = 1; iBreak <= 10; iBreak++) {
    if (iBreak === 5) {
        break;
    }
    console.log(iBreak);
}

// continue - Skips current iteration
for (let iContinue = 1; iContinue <= 5; iContinue++) {
    if (iContinue === 3) {
        continue;
    }
    console.log(iContinue);
}

// Nested loops
for (let iOuter = 1; iOuter <= 2; iOuter++) {
    for (let iInner = 1; iInner <= 3; iInner++) {
        console.log(iOuter, iInner);
    }
}

// while loop
let iWhile = 1;

while (iWhile <= 5) {
    console.log(iWhile);
    iWhile++;
}

// do-while loop
let iDoWhile = 1;

do {
    console.log(iDoWhile);
    iDoWhile++;
} while (iDoWhile <= 5);

// for-of loop - Array values
let fruitsForOf = ["Apple", "Banana", "Mango"];

for (let fruit of fruitsForOf) {
    console.log(fruit);
}

// for-in loop - Object keys
let studentForIn = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};

for (let key in studentForIn) {
    console.log(key, studentForIn[key]);
}

// forEach() - Iterates over array
let numbersForEach = [10, 20, 30];

numbersForEach.forEach(function(number, index) {
    console.log(index, number);
});

// Iterator - Returns array values
let colorsIterator = ["Red", "Green", "Blue"];
let colorIterator = colorsIterator.values();

console.log(colorIterator.next());
console.log(colorIterator.next());
console.log(colorIterator.next());
console.log(colorIterator.next());