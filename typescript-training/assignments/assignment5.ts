interface EmployeeInfo {
    name: string;
    baseSalary: number;
    experience: number;
    rating: number;
}

// Employee information array
let employees: EmployeeInfo[] = [
    { name: "Alice Johnson", baseSalary: 75000, experience: 5.1, rating: 4.2 },
    { name: "Bob Smith", baseSalary: 68000, experience: 3.2, rating: 3.8 },
    { name: "Carol Davis", baseSalary: 82000, experience: 7.1, rating: 4.5 },
    { name: "David Brown", baseSalary: 90000, experience: 10.2, rating: 2.5 },
    { name: "Eva Green", baseSalary: 60000, experience: 2.4, rating: 3.5 }
];

// Map to store Employee Name and Hike Percentage

const hikeMap = new Map<string , number>();

// Calculate hike percentage
for (const employee of employees) {

let variablePay = 0;
let bonus = 0;
let reward = 0;
   
// showing variable pay and bonus based on rating

 if (employee.rating >= 4.0) {
    variablePay = 15;
    bonus = 1500;
 } else if (employee.rating >= 3.0 && employee.rating < 4.0){
    variablePay = 10;
    bonus = 1200;
 } else {
    variablePay = 3;
    bonus = 300;
 }
 
 // Calculate reward
 
 if (employee.experience > 5){
    reward = 5000;
 }

// Calculate hike amount
 const hike = employee.baseSalary * (variablePay / 100) + bonus + reward;

// Calculate hike percentage
 const hikePercentage = (hike / employee.baseSalary) * 100;

 // Store values in Map
 hikeMap.set(employee.name, hikePercentage);
}

// Print Map values
console.log ("Hike Percentages for Employees:");

for (const [name, hikePercentage] of hikeMap.entries()) {
    console.log(`${name}: ${hikePercentage.toFixed(4)}%`);
}
