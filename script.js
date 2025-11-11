let pomodoro = document.getElementById("pomodoro-timer")
let short = document.getElementById("short-timer")
let long = document.getElementById("long-timer")
let timers = document.querySelectorAll(".timer-display")
let session = document.getElementById("pomodoro-session")
let shortBreak = document.getElementById("short-break")
let longBreak = document.getElementById("long-break")
let toggleBtn = document.getElementById("toggle")
let button = document.querySelector(".button")

let currentTimer = null;
let myInterval = null;
let timerRunning = false;
let timeRemaining = 0;

// ** show the default timer
function showDefaultTimer() {
    pomodoro.style.display = "block";
    short.style.display = "none";
    long.style.display = "none";

    currentTimer = pomodoro;
    timeRemaining = getDurationInMs(currentTimer);

}

showDefaultTimer();


function hideAll() {
    timers.forEach((timer) => {
        timer.style.display = "none"
    })
}


session.addEventListener("click", () => {
    hideAll()

    pomodoro.style.display = "block";
    session.classList.add("active")
    shortBreak.classList.remove("active")
    longBreak.classList.remove("active")

    currentTimer = pomodoro
    timeRemaining = getDurationInMs(currentTimer);

})

shortBreak.addEventListener("click", () => {
    hideAll()

    short.style.display = "block"

    session.classList.remove("active")
    shortBreak.classList.add("active")
    longBreak.classList.remove("active")

    currentTimer = short
    timeRemaining = getDurationInMs(currentTimer);

})

longBreak.addEventListener("click", () => {
    hideAll()

    long.style.display = "block"

    session.classList.remove("active")
    shortBreak.classList.remove("active")
    longBreak.classList.add("active")

    currentTimer = long
    timeRemaining = getDurationInMs(currentTimer);

})

// ** get duration in minutes from data attribute
function getDurationInMs(timerDisplay) {
    let timerDuration = timerDisplay.getAttribute("data-duration").split(":")[0];
    return timerDuration * 60 * 1000;
}

// ** Start the timer on click
function startTimer(timerDisplay) {
    if (myInterval) clearInterval(myInterval);

    // update immediately so you see full duration
    updateDisplay(timerDisplay, timeRemaining);

    myInterval = setInterval(() => {
        timeRemaining -= 1000; // subtract 1 second

        if (timeRemaining <= 0) {
            clearInterval(myInterval);
            myInterval = null;
            timerRunning = false;
            toggleBtn.textContent = "START";
            timeRemaining = 0;
            timerDisplay.textContent = "00:00";

            const alarm = new Audio("https://www.myinstants.com/media/sounds/times-up.mp3");
            alarm.play();
        } else {
            updateDisplay(timerDisplay, timeRemaining);
        }
    }, 1000);
}

function updateDisplay(timerDisplay, ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;
    timerDisplay.textContent = formattedTime;
}

toggleBtn.addEventListener("click", () => {
    if(!timerRunning)  {
        //start
        startTimer(currentTimer);
        toggleBtn.textContent = "STOP";
        timerRunning = true;
    }else {
        //stop
        clearInterval(myInterval);
        myInterval = null;
        toggleBtn.textContent = "START";
        timerRunning = false;
    }
})