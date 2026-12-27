// Global scope
let globalName = "Rahul";

function showGlobal() {
    console.log(globalName);
}

showGlobal();

// Function scope
function functionScopeExample() {
    let functionName = "Aman";
    console.log(functionName);
}

functionScopeExample();

// Block scope with let
{
    let blockName = "Raj";
    console.log(blockName);
}

// Block scope with const
{
    const blockCourse = "JavaScript";
    console.log(blockCourse);
}

// var ignores block scope
{
    var varCity = "Delhi";
}

console.log(varCity);

// let respects block scope
{
    let letCity = "Mumbai";
    console.log(letCity);
}

// Function scope with var
function varFunctionScope() {
    var functionAge = 20;
    console.log(functionAge);
}

varFunctionScope();

// Lexical scope
function outerScope() {
    let outerMessage = "Hello from outer";

    function innerScope() {
        console.log(outerMessage);
    }

    innerScope();
}

outerScope();

// Scope chain
let globalValue = 100;

function outerValue() {
    let outerNumber = 50;

    function innerValue() {
        let innerNumber = 25;

        console.log(innerNumber);
        console.log(outerNumber);
        console.log(globalValue);
    }

    innerValue();
}

outerValue();

// var in for loop
for (var iVarScope = 0; iVarScope < 3; iVarScope++) {
    console.log(iVarScope);
}

console.log(iVarScope);

// let in for loop
for (let iLetScope = 0; iLetScope < 3; iLetScope++) {
    console.log(iLetScope);
}

// const block scope
const globalCourse = "C++";

{
    const localCourse = "JavaScript";
    console.log(localCourse);
}

console.log(globalCourse);