let studyHours = 0;

function addStudyTime(hours) {
    studyHours = studyHours + hours;

    document.querySelector(".study-time").innerHTML = studyHours + "Hours";

    updateStatusMessage();
}

function resetHours() {
    studyHours = 0;

    document.querySelector(".study-time").innerHTML = studyHours + "Hours";

    updateStatusMessage();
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

/* Alternative pattern:
-- Create an updateDisplay() function wnen multiple
-- Function need to update the same UI.
-- Makes Future changes easier because update happens in one place.

See below:

function updateDisplay() {
    document.querySelector(".study-time").innerHTML = studyHours + "Hours";
}

function addStudyTime(hours) {
    studyHours + studyHours + hours;

    updateDisplay();
}

function resetHours() {
    studyHours = 0;
    
    updateDisplay();
}
  Remember, parameter are the values inside the (), and it is used when the function needs information from outside. If the function alredy knows exactly what to do, no need to add values inside the (), just leave it empty.
*/
