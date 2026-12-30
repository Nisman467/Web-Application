
// using ID selector for all the ID in html
const studentName = $("#studentName") // student name box id
const studentMarks = $("#studentMarks") // student marks box id
const addBtn = $("#add-btn") // add button id
const errorMesage = $("#errorMesage") // p tag shows error id
const outputList = $("#outputList") // p tag shows added student id
const numberOutput = $("#numberOutput") // p tag shows number of students and passed id
const searchBox = $("#searchBox") // student search box id


// using the localstorage for storing the student info
let students = JSON.parse(localStorage.getItem("students")) || [];

// variables for storing the number of student and passed student
let countStd = 0;
let countPass = 0;


// Add student button
addBtn.on("click", () => {

    const stdName = studentName.val().trim();
    const marksInput = studentMarks.val().trim();

    // checks if the inputs are empty
    if(stdName === "" || marksInput === ""){
        errorMesage.text(`Please fill in all fields!.`);
        return;
    }

    errorMesage.text("");

    const stdMarks = Number(marksInput);

    if(stdMarks < 0 || stdMarks > 100){
        errorMesage.text("Marks must be a number from 0 to 100.");
        return;
    }

    errorMesage.text("");

    let stdStatus = "Pass";

    // check whether that student passed or failed.
    if(stdMarks < 40){
        stdStatus = "Fail";
    }

    const student = {
        name : stdName,
        marks : stdMarks,
        status : stdStatus
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    updateCounts();
    displayStudents(students);

    // clearing input fields
    studentName.val("");
    studentMarks.val("");

});


// Adding student using Enter key
studentName.on("keydown", (event) => {
    if(event.key === "Enter"){
        addBtn.click();
    }
});

studentMarks.on("keydown", (event) => {
    if(event.key === "Enter"){
        addBtn.click();
    }
});


// Search student using local storage
searchBox.on("input", () => {

    const searchInput = searchBox.val().trim().toLowerCase();

    // filters students on the basis of name, marks and status
    const filtered = students.filter((student) => {
        return student.name.toLowerCase().includes(searchInput) ||
               student.marks.toString().includes(searchInput) ||
               student.status.toLowerCase().includes(searchInput);
    });

    // display the matching students
    displayStudents(filtered);

    // If no match then displaying error
    if(filtered.length === 0){
        outputList.text(`No Student Found.`);
    }

});


// calling the delete button
const displayStudents = (studentList) => {

    // clears the previous displayed output
    outputList.empty();

    studentList.forEach((student) => {

        const li = $("<li>");

        li.text(`${student.name} : ${student.marks} (${student.status}) `);

        const deleteBtn = $("<button>");

        deleteBtn.text("Delete");
        deleteBtn.addClass("delete-btn");

        deleteBtn.on("click", () => {
            deleteStudent(student);
        });

        li.append(deleteBtn);
        outputList.append(li);

    });

};


// actually deletes the student records
const deleteStudent = (student) => {

    students = students.filter((s) => s !== student);

    localStorage.setItem("students", JSON.stringify(students));

    updateCounts();

    // refresh current search results
    searchBox.trigger("input");

};


// updating the count separately
const updateCounts = () => {

    countStd = students.length;

    countPass = students.filter((student) =>
        student.status === "Pass"
    ).length;

    numberOutput.text(
        `Students: ${countStd} | Passed: ${countPass}`
    );

    const numberStudent = {
        numberStd: countStd,
        numberPass: countPass
    };

    localStorage.setItem("numberStudent", JSON.stringify(numberStudent));

};


// displaying student information when webpage loads
displayStudents(students);
updateCounts();
