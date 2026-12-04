// Write your code here:
// A function which checks if all food objects in array are plant based
const isTheDinnerVegan = foods => {
  return foods.every(food => food.source === 'plant');  
};

// Feel free to comment out the code below to test your function

const dinner = [{name: 'hamburger', source: 'meat'}, {name: 'cheese', source: 'dairy'}, {name: 'ketchup', source:'plant'}, {name: 'bun', source: 'plant'}, {name: 'dessert twinkies', source:'unknown'}];

console.log(isTheDinnerVegan(dinner))
// Should print false
