// Write your code here:
const shout = element => element.toUpperCase() + '!';

const shoutGreetings = elements => {
  let newGreetings = elements.map(shout);
  return newGreetings;
};


// Feel free to uncomment out the code below to test your function!

const greetings = ['hello', 'hi', 'heya', 'oi', 'hey', 'yo'];

console.log(shoutGreetings(greetings))
// Should print [ 'HELLO!', 'HI!', 'HEYA!', 'OI!', 'HEY!', 'YO!' ]
