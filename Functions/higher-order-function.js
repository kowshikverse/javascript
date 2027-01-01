function calculate(firstNumber, secondNumber, operation) {
    return operation(firstNumber, secondNumber);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

console.log("Addition:", calculate(400, 899, add));
console.log("Subtraction:", calculate(899, 400, subtract));
console.log("Multiplication:", calculate(400, 899, multiply));