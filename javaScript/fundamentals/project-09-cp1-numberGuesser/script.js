let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:

const generateTarget = () => Math.floor(Math.random() * 10);

// challange function to bring distance in seperate funtion
const getAbsoluteDistance = (inputNumber, secretNumber) => {
  return Math.abs(inputNumber - secretNumber);
}

const compareGuesses = (user, computer, secretNumber) => {
  let userDistance = 0;
  let compDistance = 0;
  let isWinner = false;

  // below mentioned if was part of chellenge task.
  if(user >=0 && user <=9) {
    userDistance = getAbsoluteDistance(user, secretNumber);
    compDistance = getAbsoluteDistance(computer, secretNumber);
    // compDistance = Math.abs(computer - secretNumber);
    if(userDistance > compDistance) {
      isWinner = false;
    } else {
      isWinner = true;
    }
  } else {
    alert(`Your number, ${user} is out of range`);
  }
  return isWinner;
}

// console.log(compareGuesses(6,4,9));

const updateScore = winner => {
  if(winner === 'human') {
    humanScore++;
  } else {
    computerScore++;
  }
}

const advanceRound = () => {
  currentRoundNumber++;
}

// console.log(generateTarget());