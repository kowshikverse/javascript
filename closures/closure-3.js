function createGreeter(greeting) {
    return function (name) {
        return `${greeting}, ${name}!`;
    };
}

const sayHello = createGreeter("Hello");
const sayWelcome = createGreeter("Welcome");

console.log(sayHello("Kowshik"));
console.log(sayWelcome("Lekhana"));
