// Exception : Exception is all about the error that occurred during the execution of any program. 

//Exception Handling : Exception handling is a technique used to control the exceptions. 

//In TypeScript, we have two different types of exception handling mechanisms available. 

//1. try-catch Exception handling  
//2. throw a custom exception. 

//1. try-catch Exception handling => When there is an exception, I want to ignore the same. 
// try {
//     // Code that may throw an exception
// } catch (error) {
//     // Ignore the exception
// } finally {
//     // Code that will always execute
// }

// Example

//Before Exception handling 
// let input : any ;
// console.log(input.ToUpperCase());
// console.log("Execution completed successfully. ");

// after exception handling 

// let input: any;
// try {
//     console.log(input.ToUpperCase());
// } catch (error) {
//     console.log(`Original code has failed due to => ${error}`);
//     console.log("Handling the exception gracefully.");
//     console.log(input.ToLowerCase());
// } finally {
//     console.log("Execution completed successfully. ");
// }


//2. throw a custom exception. : When there is no exception, but I want to create one intentionally
// throw new Error("Custom exception message");

let age: number = 12;

if (age < 18) {
    throw new Error("You are not eligible to apply for the vote. ")
} else {
    console.log("You are eligible to apply for the vote. ")
}
console.log("Execution is completed successfully, and the process will begin. ");