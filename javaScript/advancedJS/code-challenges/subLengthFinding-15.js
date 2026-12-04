/**
 * 
 * 
 * Write a function subLength() that takes two parameters, a string and a 
 * single character. The function 
 * should 
 * search the string for the two occurrences of the character and return the length 
 * between them including the two characters. If there are less than two 
 * or more than two occurrences of the character the function should return 0.
 * 
 */

/**
 * 
 * Ok so what i tried to do is to get the number of occurance of character first
 * and on the basis of numberofOccurance I then went ahead to see if 
 * the code can run further or not.
 * if the length is < 2 or > 2 then return 0
 * otherwise we go ahead and run the else part where our rest of the logic is 
 * residing, so what i tried to do is, i took one array called updatedArray, 
 * I then checked the first occurance of charracter using for loop the outer loop,
 * then, I checked if there is another occurance of character or not using do while 
 * loop and checked using if condition, and tried to break out of loop if 
 * it found another occurance at word[j+1], but it is pushing all elemnts of orignal word
 * after hitting first occurance. whats the bug.
 * I guess entire logic is foking bug LOL hahah
 * 
 */

// Write function below
// const subLength = (word, character) => {
//     let result = 0;
//     let numOfOccurance = 0;
//     let calculatedLength = 0;
//     let updatedArray = [];

//     word = word.split('');
//     console.log(word);
    
//     for(let i = 0; i < word.length; i++) {
//         if(word[i] === character) {
//             numOfOccurance++;
//         }
//     }
//     // console.log(numOfOccurance);
//     if(numOfOccurance < 2 || numOfOccurance > 2) {
//         calculatedLength = 0;
//     } else {
//         let firstindex;
//         let secondindex;
//         for(let i = 0; i < word.length; i++) {
//             if(word[i] === character) {
//                 if(firstindex === undefined) {
//                     firstindex = i;
//                 } else {
//                     secondindex = i;
//                 }
//             }
//             // if(word[i] === character) {
//             //     let j = i;
//             //     do {
//             //         updatedArray.push(word[j]);
//             //         j++;
//             //         if(word[j] === character) {
//             //             updatedArray.push(word[j])
//             //             // updatedArray.push(word[j+1]);
//             //             break;
//             //         }
//             //     }while(j < word.length);
//             //     break;
//             // }
//         }
//         console.log(updatedArray);
//         calculatedLength = (secondindex - firstindex) + 1;
//     }

//     return calculatedLength;

// };

// console.log(subLength('summer', 'm'));


// Below is Optimised version of my own code.


// Write function below
const subLength = (word, character) => {
    let calculatedLength = 0;
    let numOfOccurance = 0;

    let firstindex;
    let secondindex;
    
    for(let i = 0; i < word.length; i++) {
        if(word[i] === character) {
            numOfOccurance++;
            if(firstindex === undefined) {
                firstindex = i;
            } else if(secondindex === undefined) {
                secondindex = i;
            } else {
                break;
            }
        }
    }

    if(numOfOccurance !== 2) {
        calculatedLength = 0;
    } else {
        calculatedLength = (secondindex - firstindex) + 1; 
    }
    return calculatedLength;
};

console.log(subLength('saturday', 'a'));