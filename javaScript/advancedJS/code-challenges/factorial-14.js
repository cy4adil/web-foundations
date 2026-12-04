// Write function below
const factorial = (number) => {
  number = Math.abs(number);
  let fact = 1;
  for(let i = 1; i <= number; i++) {
    fact = fact * i;    
  }
  return fact;
};

console.log(factorial(6));