// Original array
let fruitsJoin = ["Apple", "Banana", "Mango", "Orange"];

// join() - Converts array into string
let joinedFruits = fruitsJoin.join(" - ");
console.log(joinedFruits);

// slice() - Extracts array elements
let numbersSlice = [5, 10, 15, 20, 25, 30];
let slicedNumbers = numbersSlice.slice(1, 4);
console.log(slicedNumbers);
console.log(numbersSlice); // Original unchanged

// splice() - Removes elements
let animalsSplice = ["Dog", "Cat", "Lion", "Tiger"];
let removedAnimals = animalsSplice.splice(1, 2);
console.log(removedAnimals);
console.log(animalsSplice);

// splice() - Inserts elements
let colorsSplice = ["Red", "Blue", "Green"];
colorsSplice.splice(1, 0, "Yellow");
console.log(colorsSplice);

// splice() - Replaces elements
let citiesSplice = ["Delhi", "Mumbai", "Pune"];
citiesSplice.splice(1, 1, "Kolkata");
console.log(citiesSplice);

// includes() - Checks whether value exists
let subjectsIncludes = ["JavaScript", "C++", "Python"];
console.log(subjectsIncludes.includes("C++"));
console.log(subjectsIncludes.includes("Java"));

// find() - Finds first matching element
let agesFind = [12, 15, 18, 21, 25];
let foundAge = agesFind.find(function(age) {
    return age >= 18;
});
console.log(foundAge);

// findIndex() - Finds first matching index
let marksFindIndex = [35, 45, 60, 75, 90];
let foundIndex = marksFindIndex.findIndex(function(mark) {
    return mark >= 60;
});
console.log(foundIndex);

// map() - Creates a modified array
let pricesMap = [100, 200, 300, 400];
let updatedPrices = pricesMap.map(function(price) {
    return price + 50;
});
console.log(updatedPrices);
console.log(pricesMap); // Original unchanged

// filter() - Selects matching elements
let numbersFilter = [10, 15, 20, 25, 30, 35];
let evenNumbers = numbersFilter.filter(function(number) {
    return number % 2 === 0;
});
console.log(evenNumbers);

// reduce() - Reduces array to one value
let numbersReduce = [10, 20, 30, 40];
let totalSum = numbersReduce.reduce(function(total, number) {
    return total + number;
}, 0);
console.log(totalSum);

// reduce() - Calculates product
let numbersProduct = [5, 10, 15];
let totalProduct = numbersProduct.reduce(function(total, number) {
    return total * number;
}, 1);
console.log(totalProduct);