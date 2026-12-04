// Write your code here:
// reference of .sort() method: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
const sortYears = elements => {
  const sorted = elements.sort((a, b) => b - a);
  // return sorted.reverse(); if a-b
  return sorted;
};


// Feel free to uncomment the below code to test your function:

const years = [1970, 1999, 1951, 1982, 1963, 2011, 2018, 1922]

console.log(sortYears(years))
// Should print [ 2018, 2011, 1999, 1982, 1970, 1963, 1951, 1922 ]

