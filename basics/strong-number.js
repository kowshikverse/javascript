function factorial(number) {
    let result = 1;

    for (let value = 2; value <= number; value++) {
        result *= value;
    }

    return result;
}

function isStrongNumber(number) {
    let total = 0;
    let currentNumber = number;

    while (currentNumber > 0) {
        const digit = currentNumber % 10;
        total += factorial(digit);
        currentNumber = Math.floor(currentNumber / 10);
    }

    return total === number;
}

const number = 145;
console.log(`${number} is ${isStrongNumber(number) ? "a strong number" : "not a strong number"}.`);
