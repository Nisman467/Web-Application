

// using ID selector for all the ID in html
const studentName = $("#studentName") // student name box id
const studentMarks = $("#studentMarks") // student marks box id
const addBtn = $("#add-btn") // add button id
const errorMesage = $("#errorMesage") // p tag shows error id
const outputList = $("#outputList") // p tag shows added student id
const numberOutput = $("#numberOutput") // p tag shows number of students and passed id


// using the localstorage for storing the student info
let students = JSON.parse(localStorage.getItem("students")) || [];
let numberStudent = JSON.parse(localStorage.getItem("numberStudent")) || {
    numberStd : 0,
    numberPass: 0
};

students.forEach((student) => {
    const li = $("<li>");
    li.text(`${student.name} : ${student.marks} (${student.status})`)
    outputList.append(li);
});

const output = $("<p>");
output.text(`Student : ${numberStudent.numberStd} | Passed : ${numberStudent.numberPass}`);
numberOutput.append(output);

// variables for storing the number of student and passed student
let countStd = numberStudent.numberStd;
let countPass = numberStudent.numberPass;

addBtn.on("click", () => {

    const stdName = studentName.val().trim();
    const marksInput = studentMarks.val().trim();

    // checks if the inputs are empty
    if(stdName === "" || marksInput === ""){
        errorMesage.text(`Please fill in all fields!.`);
        return;
    }

    errorMesage.text("");
    
    const stdMarks = Number(studentMarks.val().trim());
    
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

    const li = $("<li>");
    li.text(`${stdName} : ${stdMarks} (${stdStatus})`);
    outputList.append(li);

    // increasing the number of student 
    countStd ++;

    // check whether the entered student is passed or not.
    if(stdStatus === "Pass"){
        // increasing the number of passed student
        countPass ++;
    }
    
    numberOutput.text(`Students: ${countStd} | Passed: ${countPass}`); 

    const student = {
        name : stdName,
        marks : stdMarks,
        status : stdStatus
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    const numStudent = {
        numberStd : countStd,
        numberPass : countPass
    }

    localStorage.setItem("numberStudent", JSON.stringify(numStudent));

});

studentName.on("keydown", (event) => {
    if(event.key === "Enter"){
        addBtn.click();
    }
})

studentMarks.on("keydown", (event) => {
    if(event.key === "Enter"){
        addBtn.click();
    }
})


