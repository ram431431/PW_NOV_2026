//String : String is a data type that can store a collection of characters. 


//1. Storing a string inside the variable 
let originalString :string = " Username : Admin | Password : Admin123 ";
console.log(originalString);

//2. Method to calculate the total number of characters available inside the string 
let totalChars = originalString.length;
console.log(totalChars);

//3. Get the Character available at a specific index 
let charAtIndex5 = originalString.charAt(5);
console.log(charAtIndex5);

//4. Reverse the original string. 
let reverseString ="";
for(let i=originalString.length-1; i>=0; i--){
    reverseString += originalString.charAt(i);
}
console.log(reverseString);

//5. Method To the unwanted spaces from the string 
console.log(originalString);
console.log(originalString.trim());

//6. Method to remove all the spaces from the string 
console.log(originalString.replace(/ /g,""));

//7. Method to remove all the alphabets from the string 
console.log(originalString.replace(/[a-zA-Z]/g,""));

//8. Method to remove all the numbers from the string 
console.log(originalString.replace(/[0-9]/g,""));

//9. Method to remove all the special chars from the string 
console.log(originalString.replace(/[^0-9a-zA-Z]/g,""));

//10. Method to convert all the characters into uppercase or lowercase 
console.log(originalString.toLowerCase());
console.log(originalString.toUpperCase());

//11. Method to Extract part of the text from the string. 
console.log(originalString.substring(12, 17));
console.log(originalString.substring(31,39));

//12. Method to Extract part of the text from the dynamic string. 
let splittedString :string [] = originalString.split(" ");
console.log(splittedString);
console.log(splittedString[3]);
console.log(splittedString[7]);

//13. Method to compare two different string values 
//== (Lose equality. ) => It will compare only the value by ignoring the data type. 
//=== (Strict equality ) => It will compare both data along with its data type together. 
//includes() => "Original string contains so-and-so value or not" is what we can verify with this. 
//startsWith() => Original string starts with "so and so" value or not? 
//endsWith() => Original value ends with "so and so" value or not? 

console.log(originalString.includes("Admin"));
console.log(originalString.startsWith(" Username :"));
console.log(originalString.endsWith("Admin123 "));

//14. Convert other data types into string. 
let std :number= 123;
let ph:number = 456789;
let stdCode :string = String(std);
console.log(stdCode+ph);

//15. String to other data types 
let balance = "Account balance is $ 19,999.99";
balance = balance.replace(/[^0-9.]/g,"");//string
let bal:number = parseFloat(balance); //parseInt , parseBoolean can also be used to convert string to respective data types.
console.log(bal>=10000);