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

const friend = ['jamal', 'abid', 'kamal', 'babul']
friend.sort();
console.log(friend);



// 7. Sort an array of numbers in ascending order, keeping numeric order correct (not string order).

const numeric = [4, 7, 5, 2, 1, 6, 100, 500, 200, 3, 8, 9]
numeric.sort((a, b) => a-b);
console.log(numeric);

// 8. Given an array of numbers, log only the values greater than 10, using a loop.


const num3 = [3, 5, 7, 3, 8 , 15, 59]
for(let i = 1; i < num3.length; i++){
    if(num3[i] > 10){
        console.log(num3[i]);
    }
}


// 9. Given an array of numbers, calculate and log the total sum, using a loop.

let number1 = [5, 6, 3, 8, 9, 4]
let sum = 0;
for(let i = 0; i <= number1.length; i++){
    sum += number1[i];
    console.log(i, sum);
}