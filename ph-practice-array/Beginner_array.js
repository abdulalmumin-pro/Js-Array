//1. Create an array with 3 items of your choice. Log it.

const fruit = ['Apple', 'Guava', 'Palm']
console.log(fruit);

//2. Log the length of the array from Task 1.

const length = fruit.length;
console.log(length);

// 3. Log the item at index 0 and index 2 of the array.

const name = ['shuvo', 'raihan', 'jihad', 'nirob']
console.log(name[0]);
console.log(name[2]);

// 4. Change the item at index 1 to a new value. Log the array.

let moreName = ['ashik', 'alamin', 'hero']
moreName[1] = 'maruf';
console.log(moreName);

// 5. Add one item to the end of the array. Log the array.

moreName.push('hera')
console.log(moreName);

// 6. Remove the last item from the array. Log the array and the

const digit = [1, 3 , 5, 7]
digit.pop()
console.log(digit);

// 7. Add one item to the start of the array. Log the array.

digit.unshift(0)
console.log(digit);

// 8. Remove the first item from the array. Log the array and the removed value.

const digits = [4, 5, 6, 9]
digits.shift()
console.log(digits);

// 9. Check whether the array contains a specific value. Log true or false.

const car = ['cyckle', 'track', 'privatecare']
console.log(car.includes('rikhsha'));

// 10. Find the position of a specific value in the array. Log the number.

console.log(car.indexOf('track'));

// 11. Loop through the array with a for loop and log each item.

const people = [100, 300, 400, 700, 800, 1000]
for(let i = 0; i <= people.length; i++){
    console.log(people);
}

// 12. Loop through the array with a while loop and log each item.

let i = 0;
while(i <= people.length){
    console.log(people);
    i++
}