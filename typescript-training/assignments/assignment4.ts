/* Bank Transactions
Positive value refers Credit and Negative refers Debit Transaction
Transactions Amount
1 50000
2 -2000
3 3000
4 -15000
5 -200
6 -300
7 4000
8 -3000
First Store all the transactions in any data structure of Your Choice from collections, and by using
Loops and conditional statements
1. Print total number of credit and debit transactions completed
2. Print the total amount credited and debited in account
3. Print total amount remaining at the end in Bank Account
4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
Transaction with Amount” and also print total number of suspicious transactions */


// Store all bank transactions in an array
let transactions: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000 ];

// Initialize variables
let creditCount: number = 0;
let debitCount: number = 0;

let totalCredit: number = 0;
let totalDebit: number = 0;

let suspiciousCount: number = 0;

let balance: number = 0;

// Loop through all transactions
for (let amount of transactions) {

    // Check Credit Transaction
    if (amount > 0) {
        creditCount++;
        totalCredit += amount;
        balance += amount;
    }

    // Check Debit Transaction
    else if (amount < 0) {
        debitCount++;
        totalDebit += Math.abs(amount);
        balance += amount;
    }

    // Check suspicious transactions
    if (amount > 10000 || amount < -10000) {

        suspiciousCount++;

        if (amount > 0) {
            console.log(`Suspicious Credit Transaction with Amount: ${amount}`);
        } else {
            console.log(`Suspicious Debit Transaction with Amount: ${amount}`);
        }
    }
}

//1. Print total number of credit and debit transactions completed

console.log(`Total Credit Transactions: ${creditCount}`);
console.log(`Total Debit Transactions: ${debitCount}`);

//2. Print the total amount credited and debited in account

console.log(`Total Amount Credited: ${totalCredit}`);
console.log(`Total Amount Debited: ${totalDebit}`);

//3. Print total amount remaining at the end in Bank Account

console.log(`Remaining Bank Balance: ${balance}`);

//4. Print total number of suspicious transactions

console.log(`Total Number of Suspicious Transactions: ${suspiciousCount}`);

     
