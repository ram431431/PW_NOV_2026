/* Assignment: Write a program to perform the following tasks:
1. Count the total number of words in the sentence.
2. Print the sentence words in reverse order.
3. Convert the first character of each word to uppercase and print original sentence

String sentence = "Java programming is fun and challenging"; */

let  sentence: string = "Java programming is fun and challenging";

// 1: Count the total number of words in the sentence
let  wordCount: number = sentence.split(' ').length;
console.log(`Total number of words: ${wordCount}`);

// 2: Print the sentence words in reverse order
let  words: string[] = sentence.split(' ');
console.log(`Words in reverse order: ${words.reverse(). join(' ')}`);

// 3: Convert the first character of each word to uppercase and print original sentence
let upperCaseSentence: string = " ";
for (let word of words){
    upperCaseSentence += word.substring(0, 1).toUpperCase() + word.substring(1) + " ";
}
console.log(`Original sentence with capitalized words: ${upperCaseSentence.trim()}`);