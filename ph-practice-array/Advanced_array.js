// 1. Given an array of numbers, remove duplicates and log the unique values only.

const numbers = [2, 4, 5, 2, 5, 1, 3, 3, 5]
const uniqueNumber = []
for(let i = 0; i < numbers.length; i++){    
    if(!uniqueNumber.includes(numbers[i])){ 
        uniqueNumber.push(numbers[i]);      
    }                                       
    
}
console.log(uniqueNumber);

// 2. Given an array of mixed values (numbers and strings), separate them into two arrays and log both.

const mixed = ['apple', 35, 'plam', 33, 'tamarind', 21]
const numberValue = []
const stringValue = []

for(const item of mixed){
    if(typeof item === 'number'){
        numberValue.push(item);
    }else{
        stringValue.push(item);
    }
}
console.log(numberValue);
console.log(stringValue);

// 3. Given an array of numbers, find the largest and smallest value without using Math
// .max or Math.min directly on the whole array (use a loop).

const digits = [9, 5, 6, 8, 6, 7, 2]
let largestNum = digits[0];
let smallestNum = digits[0];

for(let i = 0; i < digits.length; i++){
    if(digits[i] > largestNum){
        largestNum = digits[i]
    }
    if(digits[i] < smallestNum){
        smallestNum = digits[i]
    }
}

console.log('largest', largestNum);
console.log('smallest', smallestNum);

// 4. Flatten a nested array (array containing arrays) into a single flat array.
// Expected: [1,2,3,4,5,6] from something like [1,[2,3],[4,[5,6]]]

const arr = [1,[2,3],[4,[5,6]]]
const result = arr.flat(2)
console.log(result);
// 5. Rotate an array left by one position (first item moves to the end). Log the result.
// Expected: [2,3,4,5,1] from [1,2,3,4,5]

const numberValues = [1, 2, 3, 4, 5]
const firstNum = numberValues.shift();
numberValues.push(firstNum);
console.log(numberValues);