let studyHours = 0;

function updateDisplay() {
    document.querySelector(".study-time").innerHTML = studyHours + "Hours";
}

function updateStatusMessage() {
    let message = document.querySelector(".status-message");
    if (studyHours >= 2) {
        message.innerHTML = "Congratulations! You completed your daily goal!";
    } else {
        message.innerHTML = "Keep going!";
    }

    message.classList.add("active");

}

function addStudyTime(hours) {
    studyHours = studyHours + hours;

    updateDisplay()

    updateStatusMessage();
}

function resetHours() {
    studyHours = 0;

    updateDisplay()

    updateStatusMessage();
}

function removeStudyTime(hours) {
    studyHours = studyHours - hours

    updateDisplay()

    updateStatusMessage();
}