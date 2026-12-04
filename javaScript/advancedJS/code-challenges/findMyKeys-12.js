// Write your code here:
// const checkKey = element => element === 'keys';

const findMyKeys = elements => {
  return elements.findIndex(element => element === 'keys');
//   return elements.findIndex(checkKey);
};


// Feel free to comment out the code below to test your function

const randomStuff = ['credit card', 'screwdriver', 'receipt', 'gum', 'keys', 'used gum', 'plastic spoon'];

console.log(findMyKeys(randomStuff))
// Should print 4