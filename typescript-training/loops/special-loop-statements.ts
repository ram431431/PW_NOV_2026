// Special Loop Statements

//1. for...of loop
//2. for...in loop
//3. do..while loop

//1. for...of loop => A for..of loop will help us to iterate over each and every value of an array. 
//2. for...in loop => A for-in loop will help us to iterate over each and every value from the object.

//Array of fruits 
let fruits: string[] = ["Apple", "Banana", "Orange"];

//normal for loop
// for(let i=0; i<fruits.length;i++){
//     console.log(fruits[i]);
// }

//for..of loop

//syntax :

//for(let value of array){
//    //console.log(value);
// }

for (let fruit of fruits) {
    console.log(fruit);
}


//for..in loop
//syntax :

//for(let key in object){
//    //console.log(key);
// }



interface empInfo {
    "id": number,
    "name": string,
    "visa": boolean,
    "address": {
        "city": string,
        "zip": number
    }
}

let empData: empInfo = {
    "id": 1234,
    "name": "Bharath",
    "visa": false,
    "address": {
        "city": "Hyd",
        "zip": 500081
    }
}

//for..in loop

for (let key in empData) {
    console.log(key);
    console.log(empData[key as keyof empInfo]);
}


//do..while loop
//syntax :

//do {
//    //console.log(value);
//} while(condition);


let i: number = 0;

//while loop
// while(i>0){
//     console.log(i);
//     i++;
// }

//do-while loop
do {
    console.log(i);
    i++;
} while (i > 0);