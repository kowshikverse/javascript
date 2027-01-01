const subtract = function (firstNumber, secondNumber) {
    return firstNumber - secondNumber;
};

const student = {
    name: "Kowshik",
    rollNumber: 101,
    marks: [82, 76, 88]
};

const total = student.marks.reduce((sum, mark) => sum + mark, 0);
const average = total / student.marks.length;

let grade;
if (average >= 85) grade = "Distinction";
else if (average >= 75) grade = "First Class";
else if (average >= 55) grade = "Second Class";
else if (average >= 40) grade = "Pass";
else grade = "Fail";

console.log("Anonymous function result:", subtract(2000, 100));
console.log(`${student.name} (Roll ${student.rollNumber})`);
console.log("Total:", total);
console.log("Average:", average);
console.log("Grade:", grade);
