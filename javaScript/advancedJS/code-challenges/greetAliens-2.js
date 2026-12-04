// You are not allowed to use .forEach() here,
// Write your code here:

const greetAliens = alienNames => {
  for(let alienName of alienNames) {
    console.log(`Oh powerful ${alienName}, we humans offer our unconditional surrender!`);
  }
};


// When you're ready to test your code, uncomment the below and run:

const aliens = ["Blorgous", "Glamyx", "Wegord", "SpaceKing"];

greetAliens(aliens);
