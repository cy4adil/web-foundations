// I was not allowed to use built-in array function .reverse()
// --------------------------------------------------------------
// Write your code here:
const reverseArray = words => {
  let updatedArray = [];
  for(let word of words) {
    updatedArray.unshift(word);
  }
  return updatedArray;
};



// When you're ready to test your code, uncomment the below and run:
 
const sentence = ['sense.','make', 'all', 'will', 'This'];

console.log(reverseArray(sentence)) 
// Should print ['This', 'will', 'all', 'make', 'sense.'];