const numberValue = 42;
const decimalValue = 78.87;
const stringValue = "JavaScript";
const booleanValue = true;
const emptyValue = null;
const undefinedValue = undefined;
const objectValue = { language: "JavaScript" };
const arrayValue = [1, 2, 3];

console.log("number:", typeof numberValue);
console.log("decimal:", typeof decimalValue);
console.log("string:", typeof stringValue);
console.log("boolean:", typeof booleanValue);
console.log("null:", typeof emptyValue);
console.log("undefined:", typeof undefinedValue);
console.log("object:", typeof objectValue);
console.log("array:", Array.isArray(arrayValue));