// 1. Combine two arrays into one new array. Log the result.

const name = ['ashik', 'roni', 'nirob', 'jihad', 'zero', 'joy']
console.log(name);
let moreName = ['hero', 'nayok', 'jero']
console.log(moreName);
const concat = name.concat(moreName);
console.log(concat);

// 2. Take a portion of an array (not the whole thing) without changing the original. Log the result.

const portion = name.slice(1, 5)
console.log(portion);

// 3. Turn an array of words into a single sentence string.
// Expected: a string like "word word word"

const words = ["I", "Love","JavaScript"]
const sentence = words.join(" ");
console.log(sentence);
 
// 4. Check two variables (one array, one not) and log whether each is an array.

const digit = 28;
console.log(Array.isArray(words));
console.log(Array.isArray(digit));

// 5. Reverse an array of at least 5 items. Log the result.

const number = [2, 3 , 5, 6 ,7]
number.reverse()
console.log(number);

// 6. Sort an array of names alphabetically. Log the result.



// 7. Sort an array of numbers in ascending order, keeping numeric order correct (not string order).



// 8. Given an array of numbers, log only the values greater than 10, using a loop.



// 9. Given an array of numbers, calculate and log the total sum, using a loop.
