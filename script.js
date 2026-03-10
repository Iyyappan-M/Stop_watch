"use strict";

let startTime;
let elapsedTime = 0;
let timerInterval;
let lapTimes = [];
let lastLapTime = 0;
let isRunning = false;

// DOM Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

// Core functions
function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedHH = hh.toString().padStart(2, "0");
    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return `${formattedHH} : ${formattedMM} : ${formattedSS} : ${formattedMS}`;
}

function print(txt) {
    display.innerHTML = txt;
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));
    }, 10);
    showButtons("STOP");
    isRunning = true;
}

function pause() {
    clearInterval(timerInterval);
    showButtons("PLAY");
    isRunning = false;
}

function reset() {
    clearInterval(timerInterval);
    print("00 : 00 : 00 : 00");
    elapsedTime = 0;
    lapTimes = [];
    lastLapTime = 0;
    lapsList.innerHTML = '<li class="empty-msg">No laps recorded yet.</li>';
    showButtons("RESET");
    isRunning = false;
}

function addLap() {
    if (!isRunning && elapsedTime === 0) return;

    // Clear empty message on first lap
    if (lapTimes.length === 0) {
        lapsList.innerHTML = '';
    }

    const currentLapTime = elapsedTime;
    const lapDuration = currentLapTime - lastLapTime;
    lastLapTime = currentLapTime;

    const lapNum = lapTimes.length + 1;
    lapTimes.push({
        num: lapNum,
        duration: lapDuration,
        total: currentLapTime
    });

    const lapItem = document.createElement('li');
    lapItem.innerHTML = `
        <span>Lap ${lapNum.toString().padStart(2, '0')}</span>
        <span>${timeToString(lapDuration)}</span>
        <span>${timeToString(currentLapTime)}</span>
    `;

    // Add to the top of the list
    lapsList.insertBefore(lapItem, lapsList.firstChild);
}

// Button management
function showButtons(buttonKey) {
    switch (buttonKey) {
        case "STOP":
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            lapBtn.disabled = false;
            resetBtn.disabled = false;
            break;
        case "PLAY":
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            lapBtn.disabled = false;
            resetBtn.disabled = false;
            break;
        case "RESET":
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            lapBtn.disabled = true;
            resetBtn.disabled = false;
            break;
    }
}

// Event Listeners
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", addLap);

// Responsive keyboard shortcuts (optional but premium feel)
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        isRunning ? pause() : start();
    } else if (e.code === "KeyL" && isRunning) {
        addLap();
    } else if (e.code === "KeyR") {
        reset();
    }
});

// Particle Animation Logic
function createParticle() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particle = document.createElement('div');
    particle.className = 'particle';

    // Randomize properties
    const size = Math.random() * 5 + 2; // Size between 2-7px
    const posX = Math.random() * window.innerWidth;
    const duration = Math.random() * 10 + 15; // Duration between 15-25s
    const delay = Math.random() * 5; // Delay up to 5s

    // Apply styles
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}px`;
    particle.style.bottom = `-20px`; // Start just below screen
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    // Add to container
    container.appendChild(particle);

    // Remove after animation to prevent memory leak
    setTimeout(() => {
        particle.remove();
    }, (duration + delay) * 1000);
}

// Initial batch and interval for particles
function initParticles() {
    // Initial batch
    for (let i = 0; i < 20; i++) {
        setTimeout(createParticle, Math.random() * 5000);
    }

    // Continuously create particles
    setInterval(createParticle, 800);
}

// Start particles on load
window.addEventListener('load', initParticles);
