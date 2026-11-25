/**
 * Take a phrase like ‘turpentine and turtles’ and translate it into its “whale talk” equivalent: ‘UUEEIEEAUUEE’.

There are a few simple rules for translating text to whale language:

There are no consonants. Only vowels excluding “y”.
The u‘s and e‘s are extra long, so we must double them in our program.
Once we have converted text to the whale language, the result is sung slowly, as is a custom in the ocean.

To accomplish this translation, we can use our knowledge of loops. Let’s get started!
 * 
 */

// let input = 'Hello My name is Adil Waheed'; // a text that has to be translate to whale talk
let input = 'turpentine and turtles';

let vowels = ['a', 'e', 'i', 'o', 'u']; // whale words

let resultArray = []; // this will help us store the vowel array

// creating loop now

for(let i = 0 ; i < input.length ; i++) {
  // console.log(input[i]);
  if(input[i] === 'e' || input[i] === 'u') {
    resultArray.push(input[i]);
  }
  for(let j = 0; j < vowels.length; j++) {
    // console.log(j);
    if(input[i] === vowels[j]) {
      // console.log(vowels[j]);
      resultArray.push(vowels[j]);
    }
  }
}

// console.log(resultArray);
let resultString = resultArray.join('').toUpperCase();
console.log(resultString);  // this is the whale language