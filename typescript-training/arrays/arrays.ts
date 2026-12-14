//Arrays : Array is a data type that can store a list of values. 

//1. Storing the data within the array 
let fruits: string[] = ["Apple", "Banana", "Orange"];
let prices: number[] = [100, 200, 150];
let fruitsAndPrices: (string | number)[] = ["Apple", 100, "Banana", 200, "Orange", 150];

//2. Accessing the data from the Array 
console.log(fruits);
console.log(fruitsAndPrices[2]);
console.log(fruitsAndPrices[3]);

//3. Adding additional values to the existing array at the end
fruits.push("Grapes");
console.log(fruits);

//4. Deleting the existing value from the array at the end 
fruits.pop();
console.log(fruits);

//5. Adding the additional value to the existing array at the beginning 
fruits.unshift("Mangos");
console.log(fruits);

//6. Deleting the existing value from the existing array at the beginning 
fruits.shift();
console.log(fruits);

//7. Adding or removing values from the existing array in the middle 
//Syntax : array.splice(index, numberOfElementsToBeDeleted, valuesToBeAdded);
fruits.splice(1,2,"Papaya", "Grapes");
console.log(fruits);

//8. Find the index of a specific value within the array. 
console.log(fruits.indexOf("Papaya"));
console.log(fruits.indexOf("Banana"));

//9. Creating a new array by extracting part of the values from the existing array 
console.log(fruits.slice(1,3));// slice(startIndex, endIndex+1);

//10. Merge two different arrays and generate a new array. 
let veggies : string[] = ["Tomato","Potato"];
let fruitsAndVeggies = fruits.concat(veggies);
console.log(fruitsAndVeggies);

//11. Reverse the values stored inside the array. 
fruits.reverse();
console.log(fruits);

//12. Sort the values stored inside the array. 
let sortedValues = fruits.sort();
console.log(sortedValues);