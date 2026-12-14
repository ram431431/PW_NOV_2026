/* Assignment: Write a program to print * in triangle pattern
1. If I will pass int rows = 5 then it should print triangle with 5 Rows
*
**
***
****
***** */
  
let rows: number = 5;

for (let i = 1; i <= rows; i++) {
    let pattern: string = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}
