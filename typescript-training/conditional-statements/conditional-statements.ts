//Conditional statements 

//Conditional statements are all about statements written along with conditions. 


// (condition){
// statement 1 /line 1
// }

// (condition){
// statement 2 /line 2
// }

//There are two different types of conditional statements available in TypeScript or JavaScript. 

//1.If-else conditional statement 
//2. Switch case conditional statement 

//1.If-else conditional statement 

// If-else will be used when we don't know the result of the condition before itself. 
// if(condition){
// statement 1 /line 1
// }else if(condition){
// statement 2 /line 2
// }else if(condition){
// statement 3 /line 3
//} else {
// statement 4 /line 4
// }

let percentage = 85; // Example percentage value

if (percentage >= 90) {
    console.log("Grade: A");
} else if (percentage >= 80) {
    console.log("Grade: B");
} else if (percentage >= 70) {
    console.log("Grade: C");
} else if (percentage >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

//2.nested if-else conditional statement 

//if(condition){
// statement 1 /line 1
    // if(condition){
    // statement 2 /line 2
    // } else {
    // statement 3 /line 3
    // }
// } else {
// statement 4 /line 4
// }

if (percentage >= 90) {
    console.log("Grade: A");
    if (percentage >= 95) {
        console.log("You are eligible for a gold medal. !");
    } else {
        console.log("You are not eligible for a gold medal!");
    }
} else if (percentage >= 80) {
    console.log("Grade: B");
    if (percentage >= 85) {
        console.log("You are eligible for a silver medal!");
    } else {
        console.log("You are not eligible for a silver medal!");
    }
} else if (percentage >= 70) {
    console.log("Grade: C");
} else if (percentage >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

//2. Switch case conditional statement 

//Switch case conditional statements are all about choosing one option among multiple. 
//We know the result of the condition. All we need is to choose one option among multiple. 

//switch(expression/option){
// case option1:
// statement 1 /line 1
// break; //Once, after completing the selected code, exit the switch statement. 
// case option2:
// statement 2 /line 2
// break;
// default:
// statement 3 /line 3
// }

let environment = "prod";

switch (environment) {
    case "dev":
        console.log("Development environment");
        console.log("Launch the application www.dev.amazon.com. ")
        break;
    case "test":
        console.log("Testing environment");
        console.log("Launch the application www.test.amazon.com. ")
        break;
    case "prod":
        console.log("Production environment");
        console.log("Launch the application www.amazon.com. ")
        break;
    default:
        console.log("Unknown environment");
        console.log("Cannot launch the application.");
}