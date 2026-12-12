
// Student dataset
const students = [
    { name: "Asha", marks: 85 },
    { name: "Ravi", marks: 45 },
    { name: "Priya", marks: 92 },
    { name: "Kiran", marks: 35 }
];

// ES5 function example
// function greet(name) {
//     return "Hello " + name;
// }

// ES6 arrow function
const greet = name => `Hello ${name}`;

// Array destructuring
const [firstStudent, secondStudent] = students;

console.log(greet(firstStudent.name));

// Object destructuring
const { name, marks } = firstStudent;

console.log(`${name} scored ${marks} marks.`);

// map() - Get all student names
const studentNames = students.map(student => student.name);

console.log("Student Names:", studentNames);

// filter() - Get students who passed
const passedStudents = students.filter(
    student => student.marks >= 40
);

console.log("Passed Students:", passedStudents);

// reduce() - Calculate total marks
const totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);

console.log("Total Marks:", totalMarks);

// Calculate average
const average = totalMarks / students.length;

console.log("Average Marks:", average);

// HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const summary = document.getElementById("summary");
const filter = document.getElementById("filter");

// Display students
const displayStudents = (data) => {
    studentList.innerHTML = "";

    data.forEach(({ name, marks }) => {
        const status = marks >= 40 ? "Passed" : "Failed";

        studentList.innerHTML += `
            <p>
                <strong>${name}</strong> -
                ${marks} marks -
                ${status}
            </p>
        `;
    });
};

// Display summary
const displaySummary = () => {
    const total = students.reduce(
        (sum, student) => sum + student.marks, 0
    );

    summary.textContent =
        `Total Students: ${students.length} | 
         Total Marks: ${total} | 
         Average: ${(total / students.length).toFixed(2)}`;
};

// Event listener - Add student
studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentMarks = Number(
        document.getElementById("studentMarks").value
    );

    if (!studentName || studentMarks < 0 || studentMarks > 100) {
        alert("Please enter a valid name and marks.");
        return;
    }

    students.push({
        name: studentName,
        marks: studentMarks
    });

    studentForm.reset();

    displayStudents(students);
    displaySummary();
});

// Event listener - Filter students
filter.addEventListener("change", () => {
    let filteredStudents = students;

    if (filter.value === "passed") {
        filteredStudents = students.filter(
            student => student.marks >= 40
        );
    } else if (filter.value === "failed") {
        filteredStudents = students.filter(
            student => student.marks < 40
        );
    }

    displayStudents(filteredStudents);
});

// Initial display
displayStudents(students);
displaySummary();
