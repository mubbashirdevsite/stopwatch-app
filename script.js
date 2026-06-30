// ==========================================
// Stopwatch App
// Author: M Mubbashir Idrees
// ==========================================

// ==============================
// Select Elements
// ==============================
const timerDisplay = document.getElementById("timerDisplay");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const lapList = document.getElementById("lapList");

// ==============================
// Variables
// ==============================
let startTime = 0;
let elapsedTime = 0;
let animationFrame = null;
let running = false;

const laps = [];

// ==============================
// Event Listeners
// ==============================
startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resumeBtn.addEventListener("click", resumeStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);

// ==============================
// Start Stopwatch
// ==============================
function startStopwatch() {

    if (running) return;

    running = true;

    startTime = performance.now() - elapsedTime;

    updateTimer();

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
    lapBtn.disabled = false;
}

// ==============================
// Update Timer
// ==============================
function updateTimer(currentTime) {

    if (!running) return;

    elapsedTime = currentTime - startTime;

    timerDisplay.textContent = formatTime(elapsedTime);

    animationFrame = requestAnimationFrame(updateTimer);
}

// ==============================
// Pause Stopwatch
// ==============================
function pauseStopwatch() {

    if (!running) return;

    running = false;

    cancelAnimationFrame(animationFrame);

    pauseBtn.disabled = true;
    resumeBtn.disabled = false;
    lapBtn.disabled = true;
}

// ==============================
// Resume Stopwatch
// ==============================
function resumeStopwatch() {

    if (running) return;

    running = true;

    startTime = performance.now() - elapsedTime;

    animationFrame = requestAnimationFrame(updateTimer);

    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
    lapBtn.disabled = false;
}

// ==============================
// Reset Stopwatch
// ==============================
function resetStopwatch() {

    running = false;

    cancelAnimationFrame(animationFrame);

    startTime = 0;
    elapsedTime = 0;

    laps.length = 0;

    timerDisplay.textContent = "00:00:00:000";

    lapList.innerHTML = "";

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resumeBtn.disabled = true;
    lapBtn.disabled = true;
}

// ==============================
// Record Lap
// ==============================
function recordLap() {

    if (!running) return;

    laps.push(elapsedTime);

    renderLaps();
}

// ==============================
// Render Lap List
// ==============================
function renderLaps() {

    lapList.innerHTML = "";

    const fastest = Math.min(...laps);
    const slowest = Math.max(...laps);

    laps.forEach((lap, index) => {

        const li = document.createElement("li");

        if (lap === fastest && laps.length > 1) {
            li.classList.add("fastest");
        }

        if (lap === slowest && laps.length > 1) {
            li.classList.add("slowest");
        }

        li.innerHTML = `
            <span>Lap ${index + 1}</span>
            <strong>${formatTime(lap)}</strong>
        `;

        lapList.prepend(li);

    });

}

// ==============================
// Format Time
// HH:MM:SS:MS
// ==============================
function formatTime(milliseconds) {

    const hours = Math.floor(milliseconds / 3600000);

    const minutes = Math.floor((milliseconds % 3600000) / 60000);

    const seconds = Math.floor((milliseconds % 60000) / 1000);

    const ms = Math.floor(milliseconds % 1000);

    return (
        pad(hours) +
        ":" +
        pad(minutes) +
        ":" +
        pad(seconds) +
        ":" +
        ms.toString().padStart(3, "0")
    );
}

// ==============================
// Leading Zero Helper
// ==============================
function pad(value) {

    return value.toString().padStart(2, "0");

}