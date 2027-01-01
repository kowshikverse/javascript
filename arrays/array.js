const numbers = [10, 20, 30, 40, 50];

console.log("Original:", numbers);
console.log("First item:", numbers[0]);
console.log("Slice:", numbers.slice(1, 4));
console.log("Double:", numbers.map(number => number * 2));
console.log("Above 25:", numbers.filter(number => number > 25));
console.log("Total:", numbers.reduce((total, number) => total + number, 0));

numbers.push(60);
console.log("After push:", numbers);
numbers.pop();
console.log("After pop:", numbers);