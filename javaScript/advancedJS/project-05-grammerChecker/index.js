let story = 'Last weekend, I took literally the most beautifull bike ride of my life. The route is called "The 9W to Nyack" and it stretches all the way from Riverside Park in Manhattan to South Nyack, New Jersey. It\'s really an adventure from beginning to end! It is a 48 mile loop and it literally took me an entire day. I stopped at Riverbank State Park to take some artsy photos. It was a short stop, though, because I had a freaking long way to go. After a quick photo op at the very popular Little Red Lighthouse I began my trek across the George Washington Bridge into New Jersey. The GW is a breathtaking 4,760 feet long! I was already very tired by the time I got to the other side. An hour later, I reached Greenbrook Nature Sanctuary, an extremely beautifull park along the coast of the Hudson. Something that was very surprising to me was that near the end of the route you literally cross back into New York! At this point, you are very close to the end.';

let storyWords = story.split(' ');
let unnecessaryWord = 'literally';
let misspelledWord = 'beautifull';
let badWord = 'freaking';

console.log(story);
// console.log(storyWords);

let count = 0;
storyWords.forEach(word => {count++;});
console.log(count); // to check how many words in storyWords array
// console.log(storyWords.length);

// Filtering array
storyWords = storyWords.filter(word => word !== unnecessaryWord);
console.log(storyWords);

storyWords = storyWords.map(word => {
  if(word === misspelledWord) {
    return 'beautiful';
  } else {
    return word;
  }
});
console.log(storyWords);

// Removing bad word
const badWordIndex = storyWords.findIndex(word => word === badWord);
console.log(badWordIndex);
// console.log(storyWords[badWordIndex]);

// replacing badWord with something more appropriate
storyWords[badWordIndex] = 'really';
// story.replace(badWord, 'really');
// console.log(story);
// console.log(storyWords[badWordIndex]);

// Next, lets check if every element is 10 char or less
const lengthCheck = storyWords.every(word => word <= 10);
console.log(lengthCheck);

// changing a word that has more than 10 char to have less
storyWords = storyWords.map(word => {
  if(word.length > 10) {
    return 'stunning';
  } else {
    return word;
  }
});

const checkWordGreaterThanTen = storyWords.every(word => word >= 10);
console.log(checkWordGreaterThanTen);
// console.log(storyWords.join(' '));

story = storyWords.join(' ');
console.log(story);