
let subjectCount = 1;

// ADD NEW SUBJECT

function addSubject() {

    subjectCount++;

    let subjects = document.getElementById("subjects");

    let newSubject = document.createElement("div");

    newSubject.className = "subject-row";

    newSubject.innerHTML = `
        <input type="text"
        class="subject-name"
        placeholder="Subject name">

        <input type="number"
        class="credit-hours"
        placeholder="Credits"
        min="1" max="6">

        <select class="grade">
            <option value="">Select Grade</option>
            <option value="4">A</option>
            <option value="3.67">A-</option>
            <option value="3.33">B+</option>
            <option value="3">B</option>
            <option value="2.67">B-</option>
            <option value="2.33">C+</option>
            <option value="2">C</option>
            <option value="1.67">C-</option>
            <option value="1">D</option>
            <option value="0">F</option>
        </select>

        <button class="delete-btn"
        onclick="removeSubject(this)">X</button>
    `;

    subjects.appendChild(newSubject);

    document.getElementById("result-card").style.display = "none";
}


// REMOVE SUBJECT

function removeSubject(button) {

    let subjects = document.querySelectorAll(".subject-row");

    if (subjects.length === 1) {
        alert("At least one subject is required!");
        return;
    }

    button.parentElement.remove();

    subjectCount--;

    document.getElementById("result-card").style.display = "none";
}


// CALCULATE GPA

function calculateGPA() {

    let subjects = document.querySelectorAll(".subject-row");

    let totalPoints = 0;
    let totalHours = 0;

    for (let subject of subjects) {

        let name = subject.querySelector(".subject-name").value.trim();

        let hoursInput = subject.querySelector(".credit-hours").value;

        let hours = Number(hoursInput);

        let gradeValue = subject.querySelector(".grade").value;

        if (name === "" || hoursInput === "" || gradeValue === "") {
            alert("Please fill in all subject details!");
            return;
        }

        if (!Number.isInteger(hours) || hours < 1 || hours > 6) {
            alert("Credit hours must be between 1 and 6!");
            return;
        }

        let grade = Number(gradeValue);

        totalPoints += hours * grade;

        totalHours += hours;
    }

    let gpa = totalPoints / totalHours;

    document.getElementById("gpa-result").innerText =
        gpa.toFixed(2);

    document.getElementById("total-hours").innerText =
        "Total Credit Hours: " + totalHours;

    document.getElementById("result-card").style.display = "block";

    document.getElementById("result-card").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// RESET CALCULATOR

function resetCalculator() {

    let confirmReset = confirm(
        "Are you sure you want to reset all subjects?"
    );

    if (confirmReset) {

        document.getElementById("subjects").innerHTML = "";

        subjectCount = 0;

        addSubject();

        document.getElementById("result-card").style.display = "none";
    }
}
