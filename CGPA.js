function addCourse() {
  const course = document.createElement("div");
  course.className = "course";
  course.innerHTML = `
    <input type="number" class="credits" min="0.01" step="any" placeholder="Course credits">
    <input type="number" class="grade" min="0" step="any" placeholder="Grade points">
    <button type="button" class="remove-button" onclick="this.parentElement.remove()">Remove</button>
  `;
  document.getElementById("courses").appendChild(course);
  clearResult();
}

function calculateCGPA() {
  const courses = document.querySelectorAll(".course");
  let totalCredits = 0;
  let totalPoints = 0;

  for (const course of courses) {
    const creditsInput = course.querySelector(".credits").value;
    const gradeInput = course.querySelector(".grade").value;
    const credits = Number(creditsInput);
    const grade = Number(gradeInput);

    if (creditsInput === "" || gradeInput === "" || !Number.isFinite(credits) || !Number.isFinite(grade) || credits <= 0 || grade < 0) {
      document.getElementById("result").textContent = "";
      document.getElementById("message").textContent =
        "Please enter valid credits (above 0) and grade points (0 or above) for every course.";
      return;
    }

    totalCredits += credits;
    totalPoints += credits * grade;
  }

  const cgpa = totalPoints / totalCredits;
  document.getElementById("result").textContent = "Your CGPA is: " + cgpa.toFixed(2);
  document.getElementById("message").textContent = "";
}

function clearResult() {
  document.getElementById("result").textContent = "";
  document.getElementById("message").textContent = "";
}

function clearCourses() {
  document.getElementById("courses").innerHTML = `
    <div class="course">
      <input type="number" class="credits" min="0.01" step="any" placeholder="Course credits">
      <input type="number" class="grade" min="0" step="any" placeholder="Grade points">
    </div>`;
  clearResult();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function estimateTargetCGPA() {
  const currentCGPA = Number(document.getElementById("currentCGPA").value);
  const completedCredits = Number(document.getElementById("completedCredits").value);
  const futureCredits = Number(document.getElementById("futureCredits").value);
  const targetCGPA = Number(document.getElementById("targetCGPA").value);

  const result = document.getElementById("targetResult");

  if (
    document.getElementById("currentCGPA").value === "" ||
    document.getElementById("completedCredits").value === "" ||
    document.getElementById("futureCredits").value === "" ||
    document.getElementById("targetCGPA").value === "" ||
    currentCGPA < 0 ||
    completedCredits < 0 ||
    futureCredits <= 0 ||
    targetCGPA < 0
  ) {
    result.textContent = "Enter valid values in all fields.";
    return;
  }

  const neededAverage =
    (targetCGPA * (completedCredits + futureCredits) -
      currentCGPA * completedCredits) /
    futureCredits;

  result.textContent =
    "You need an average of " + neededAverage.toFixed(2) +
    " grade points in your future credits.";
}