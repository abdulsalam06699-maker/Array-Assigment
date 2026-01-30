// 1. Create an array of 5 students’ names and print it
let students = ["Salam", "Saleem", "Ajid", "Zeshan", "Ali"];
console.log(  students);

// 2. Print the 3rd student from the array (Index 2)
console.log(students[2]);

// 3. Add a new student at the end and print
students.push("Bilal Shaikh");
console.log( students);

// 4. Remove the last student and print
students.pop();
console.log(  students);

// 5. Add a new student at the beginning and print
students.unshift("Hassan");
console.log(  students);

// 6. Remove the first student and print
students.shift();
console.log(students);

// 7. Print the total number of students
console.log(students.length);

// 8. Find the index of "Ahmed"
let indexAhmed = students.indexOf("Ahmed");
console.log(  indexAhmed);

// 9. Check if "Sara" exists in the array
let Sara = students.includes("Sara");
console.log(Sara);

// 10. Copy the first 2 students using slice and print
let firstTwo = students.slice(0, 2);
console.log( firstTwo);

// 11. Remove the 2nd student (Index 1) using splice and print
students.splice(1, 1); 
console.log( students);