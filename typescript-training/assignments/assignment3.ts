/* A bank evaluates loan applicants based on the following criteria:
1. Credit Score:
o If the credit score is above 750, the loan is automatically approved.
o If the credit score is between 650 and 750, additional checks are performed.
o If the credit score is below 650, the loan is denied.
2. Income:
o For credit scores between 650 and 750, the customer’s income must be at least $50,000
for the loan to be considered.

3. Employment Status:
o If the customer’s income is at least 50,000, the system checks whether the customer is
employed.
o If the customer is unemployed, the loan is denied.
4. Debt-to-Income Ratio:
o If the customer is employed, the system checks the debt-to-income (DTI) ratio.
o If the DTI ratio is less than 40%, the loan is approved.
o If the DTI ratio is 40% or greater, the loan is denied.

Create common function and then based on below details, print whether user is eligible to get the loan
or not
customerName = "John Doe";
creditScore = 720;
income = 55000.0;
isEmployed = true;
debtToIncomeRatio = 35.0; */

let CreditScore: number = 750;
let Income: number = 55000.0;
let IsEmployed: boolean = true;
let DebtToIncomeRatio: number = 35.0;

function isEligibleForLoan(creditScore: number, income: number, isEmployed: boolean, debtToIncomeRatio: number): string {
    if (creditScore > 750) {
        return "loan is automatically approved.";
    } else if (creditScore >= 650 && creditScore <= 750) {
        if (income >= 50000) {
            if (isEmployed) {
                if (debtToIncomeRatio < 40) {
                    return "loan approved.";
                } else {
                    return "loan denied: Debt-to-Income ratio is too high.";
                }
            } else {
                return "loan denied: Customer is unemployed.";
            }
        } else {
            return "loan denied: Income is insufficient.";
        }
    } else {
        return "loan denied: Credit score is too low.";
    }
}
console.log(isEligibleForLoan(CreditScore, Income, IsEmployed, DebtToIncomeRatio));
