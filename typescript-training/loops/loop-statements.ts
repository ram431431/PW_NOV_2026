//Loop Statements

//Loop statements mean: loop the statements or execute the same set of statements multiple times. 


let name :string = "Srikanth";

//Before Loops
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);
// console.log(name);

//After loop statements

// (loop-condition){
//     //statements
// }

//There are mainly two different types of loop statements available. 

//1. for loop => When we know the total number of iterations to be executed before itself 
//2. while loop => When we don't know the total number of iterations to be executed before 

//1. for loop => When we know the total number of iterations to be executed before itself 

// Syntax : 
// for(condtion-to-start; condition-to-end; interval){
//     //statements
// }

for(let i=1; i<=10; i++){
    console.log(name);
}

//2. while loop

// Syntax :
// while(condition-to-start){
//     //statements
// }

let j:number = 1;
let pageLoaded :boolean = false;

while(j>0){

    if(pageLoaded || j >10){
        break; //Break is called a jumping statement, and it is going to break the entire loop once it is executed. 
    }

    console.log("Refresh the Page");
    j++;
}