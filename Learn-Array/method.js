const birds = ['parrot', 'moyna', 'pigeon', 'whaterhen', 'tailerbird']
console.log(birds);
console.log(birds.includes('nightangel')); // cheack true/false
birds.push('egol'); // add new in last index

if(birds.includes('egol')){ // includes use in conditionals operator
    console.log('the king birs');
}else{
    console.log('general bird');
}

const moreBirds = ['martin', 'sheg', 'duck', 'kingfisher']
const allBirds = birds.concat(moreBirds); // combine multiple array
console.log(allBirds);

const human = ['children', 'youth', 'man', 'oldman']
console.log(human);
const method = human.join(' => ') // convert and modify array 
console.log(method);

const position = human.indexOf('man'); // provide mentioned value index
console.log(position);
console.log(Array.isArray(human)); // cheack array or others operator

console.log(Array.isArray([47])); // inside create new array

const fish = ['hilisha', 'rohucarp', 'helicapterfish', 'commoncarp']
const result = fish.slice(0, 2); // print 0 to before 2 index value
console.log(result);

const num = [2, 5, 6, 7, 8, 9]
console.log(num.slice(2)); // start from 6 to last for print
console.log(num);

console.log();
const digit = [4, 6, 3, 7, 8, 5]
const digitResult = digit.splice(2, 3 , 99 , 90 ,100); // digit ins: 2 select the value
//  3 print three item others digit push in emty place
console.log(digitResult);
console.log(digit);

const num1 = [2, 5, 3, 7, 8, 4, 9]
console.log(num1.reverse()); // modift for reversed

const num7 = [4, 6, 7, 1, 2]
num7.sort(); // sorted all value step by step
console.log(num7);

// <=  ==================================================  =>

const freinds = ['abul', 'kabul', 'khaybur', 'zero']
const afterReversed =[]
for(const freind of  freinds){
    console.log(freind);
    afterReversed.unshift(freind);
    console.log(afterReversed);
}

const digits = [2, 5, 5, 4, 8, 6]
for(let i = digits.length-1; i >= 0; i--){
    console.log(i, digits[i]);
}