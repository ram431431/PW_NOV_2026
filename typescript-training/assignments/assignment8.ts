/* Assignment: Write a program to search for all occurrences of a “Java” word in the paragraph and print their
indexes.
1. Find total number of occurrences
2. Print count and Indexes of the word

String paragraph = "Java is a popular programming language. Java is used for web
development, mobile applications, and more."; */

let paragraph: string = "Java is a popular programming language. Java is used for web development, mobile applications, and more.";
let word: string = "Java";
let occurences: number = 0;
let indexes: number[] = [];

// Find total number of occurrences and their indexes
for (let i: number = 0; i < paragraph.length; i++) {
    if (paragraph.substring(i, i + word.length) === word) {
        occurences++;
        indexes.push(i);
    }
}

// Print count and indexes of the word
console.log(`Total occurrences: ${occurences}`);
console.log(`Indexes: ${indexes.join(', ')}`);