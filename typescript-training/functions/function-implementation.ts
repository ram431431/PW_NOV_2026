//Function => A function is nothing but a block of code or a collection of statements written together to complete a specific task. 


//1. Identify the duplicate code and separate the same from the actual program. 
//2. Copy the duplicate code and add it inside the block or curly braces. 
//3. Update unique name along with the keyword function to each and every block. 


//1. Function without parameters and without a return type 
function logoutAndCloseBrowser(): void {
    console.log("Logout from the application");
    console.log("Close the browser");
}

//2. Function with parameters and without a return type 
function launchBrowserAndLogin(browser: string): void { 
    console.log(`Launch the ${browser} Browser`);
    console.log("Enter the URL: https://www.uat.icici.com/");
    console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
    console.log("Click on the login button");
}

//3. Function with parameters and with a return type 
function loginAndGetBalance(browser: string, url: string, username: string, password: string): number {
    console.log(`Launch the ${browser} Browser`);
    console.log(`Enter the URL: ${url}`);
    console.log(`Enter the username as '${username}' and password as '${password}'`);
    console.log("Click on the login button");
    console.log("Navigate to the account balance page");
    let accountBalance: number = 100000; //local variable    
    return accountBalance;
}

//4. Function without parameters and with a return type 
function getAccountBalance(): number {
    console.log("Navigate to the account balance page");
    let accountBalance: number = 100000; //local variable    
    return accountBalance;
}

//Calling functions 
launchBrowserAndLogin("Chrome");
let balance = loginAndGetBalance("Chrome", "https://www.uat.icici.com/", "Bharath", "Bharath@123");
console.log(`Account Balance: ${balance}`);
logoutAndCloseBrowser();


//5.Function with optional parameters 
function empDetails(empId : number, empName:string , empAge?:number){ //? represents optional
    console.log(`Employee ID: ${empId}`);
    console.log(`Employee Name: ${empName}`);
    console.log(`Employee Age: ${empAge}`);
}

//6.Function with default parameters 
function empInfo(empId : number, empName:string , empVisaStatus:boolean=false){ 
    console.log(`Employee ID: ${empId}`);
    console.log(`Employee Name: ${empName}`);
    console.log(`Employee Visa Status: ${empVisaStatus}`);
}

//7.Function with rest parameters or unlimited parameters 
function sumOfNumbers(...input:number[]):number{
    let sum = 0;
    for(let val of input){
        sum=sum+val;
    }
    return sum;
}

//Calling functions 
empDetails(123,"Sarath");
empDetails(123,"Bharath",35);

empInfo(123,"Sarath");
empInfo(123,"Bharath",true);


console.log(sumOfNumbers(1,2,3,4,5));