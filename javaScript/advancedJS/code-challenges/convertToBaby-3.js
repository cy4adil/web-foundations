// You are not allowed to use .map() built-in Array method but we will use them later.
// Write your code here:
const convertToBaby = elements => {
  let updatedArray = [];
  for (let element of elements) {
    updatedArray.push(`baby ${element}`);
  }
  return updatedArray;
};


// When you're ready to test your code, uncomment the below and run:

const animals = ['panda', 'turtle', 'giraffe', 'hippo', 'sloth', 'human'];

console.log(convertToBaby(animals)) 

