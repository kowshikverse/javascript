function isPrime(number) {
    if (number < 2) return false;

    for (let divisor = 2; divisor <= Math.sqrt(number); divisor++) {
        if (number % divisor === 0) return false;
    }

    return true;
}

const number = 29;
console.log(`${number} is ${isPrime(number) ? "a prime number" : "not a prime number"}.`);
