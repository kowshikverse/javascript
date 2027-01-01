function createCounter(initialValue) {
    let count = initialValue;

    return function () {
        count += 1;
        return count;
    };
}

const counter = createCounter(10);
console.log(counter());
console.log(counter());
console.log(counter());