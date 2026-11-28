/**
 * A restaurant has hired you to create a function for their website that allows them 
 * to set a meal and price each morning for Today’s Special. Use your 
 * knowledge of getters and setters to make sure anyone who uses the new function can
 *  generate a meal and a price for Today’s Special without any embarrassing errors!
 * 
 */

const menu = {
  _meal: '',
  _price: 0,
  set meal(mealToCheck){
    if(typeof mealToCheck === 'string') {
      this._meal = mealToCheck;
    } else {
      console.log('This is not a valid meal name');
    }
  },
  set price(priceToCheck) {
    if(typeof priceToCheck === 'number' && priceToCheck > 0) {
      this._price = priceToCheck;
    }
  },
  get todaysSpecial() {
    if(this._meal && this._price){
      return `Today's Special is ${this._meal} for ${this._price}!`;
    } else {
      return 'Meal or Price was not set correctly!';
    }
  }
};

// console.log(menu);

// menu.meal = 'Pasta';
// menu.price = 150;

// console.log(menu);
// console.log(menu.todaysSpecial);
// console.log(Object.keys(menu));

const meals = ['Pasta', 'Burger', 'Pizza', 'Biryani', 'Sandwich'];
const prices = [150, 250, 500, 200, 180];

let randomIndex = Math.floor(Math.random() * meals.length);
let randomMeal = meals[randomIndex];
let randomPrice = prices[randomIndex];

menu.meal = randomMeal;
menu.price = randomPrice;

console.log(menu.todaysSpecial);



