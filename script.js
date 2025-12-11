const timeDisplay = document.getElementById('timeDisplay');
const statusMessage = document.getElementById('statusMessage');
const resetBtn = document.getElementById('resetBtn');
const timerCard = document.querySelector('.timer-card');
const progressBar = document.getElementById('progressBar');
const overtimeText = document.getElementById('overtimeText');

const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;
// For testing purposes, you can uncomment the line below to set the limit to 10 seconds
// const TWELVE_HOURS_MS = 10 * 1000; 

let startTime;
let timerInterval;

function init() {
    const storedStartTime = localStorage.getItem('timerStartTime');
    if (storedStartTime) {
        startTime = parseInt(storedStartTime, 10);
    } else {
        resetTimer();
    }

    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function resetTimer() {
    startTime = Date.now();
    localStorage.setItem('timerStartTime', startTime);
    updateTimer();

    // Reset UI state immediately
    timerCard.classList.remove('overtime');
    statusMessage.textContent = 'En tiempo';
    progressBar.style.width = '100%';
}

function updateTimer() {
    const now = Date.now();
    const elapsed = now - startTime;

    // Calculate progress (starts at 100%, goes to 0%)
    let progressPercentage = 100 - ((elapsed / TWELVE_HOURS_MS) * 100);

    // Check for overtime
    if (elapsed >= TWELVE_HOURS_MS) {
        progressPercentage = 0; // Ensure it stays at 0
        if (!timerCard.classList.contains('overtime')) {
            timerCard.classList.add('overtime');
            statusMessage.textContent = '¡Tiempo excedido!';
        }
    } else {
        if (timerCard.classList.contains('overtime')) {
            timerCard.classList.remove('overtime');
            statusMessage.textContent = 'En tiempo';
        }
    }

    // Update progress bar
    progressBar.style.width = `${Math.max(0, progressPercentage)}%`;

    displayTime(elapsed);
}

function displayTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedTime = [
        hours.toString().padStart(2, '0'),
        minutes.toString().padStart(2, '0'),
        seconds.toString().padStart(2, '0')
    ].join(':');

    timeDisplay.textContent = formattedTime;
}

resetBtn.addEventListener('click', () => {
    // Add a small animation effect on click
    resetBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        resetBtn.style.transform = '';
    }, 100);

    resetTimer();
});

// Initialize the app
init();
