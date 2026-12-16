
// 1. Variables: var, let and const

var company = "Cynaris Solutions";
let internName = "Aishwarya";
const internshipDuration = "2 Months";

console.log("Company:", company);
console.log("Intern:", internName);
console.log("Duration:", internshipDuration);


// 2. JavaScript Data Types

let name = "Aishwarya";       // String
let age = 20;                 // Number
let isIntern = true;          // Boolean
let salary = null;            // Null
let experience;               // Undefined

console.log(name, age, isIntern, salary, experience);


// 3. Normal Function

function greet() {
    return "Welcome to the Internship!";
}

console.log(greet());


// 4. Function with Parameters

function add(a, b) {
    return a + b;
}

console.log("Addition:", add(10, 20));


// 5. Arrow Function

const multiply = (a, b) => {
    return a * b;
};

console.log("Multiplication:", multiply(5, 4));


// 6. Template Literals

const message = `Hello ${internName}, welcome to ${company}!`;

console.log(message);


// 7. Scope

let globalMessage = "This is outside the function";

function showMessage() {
    let localMessage = "This is inside the function";

    console.log(globalMessage);
    console.log(localMessage);
}

showMessage();
