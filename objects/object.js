const employee = {
    id: 101,
    name: "Kowshik",
    age: 21,
    department: "Software Development",
    skills: ["JavaScript", "Python", "Web Development"]
};

console.log("Employee:", employee);
console.log("Name:", employee.name);
console.log("Department:", employee.department);
console.log("Skills:", employee.skills.join(", "));

employee.age = 22;
console.log("Updated age:", employee.age);
