let timer = document.getElementById("timer");
let laps = document.getElementById("laps");

let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");
let lapBtn = document.getElementById("lapBtn");

let interval;
let elapsedTime = 0;
let running = false;

// Format time as hh:mm:ss
function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  let minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  let seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

function updateTime() {
  elapsedTime += 100;
  timer.textContent = formatTime(elapsedTime);
}

// Start
startBtn.addEventListener("click", () => {
  if (!running) {
    running = true;
    interval = setInterval(updateTime, 100);
  }
});

// Stop
stopBtn.addEventListener("click", () => {
  running = false;
  clearInterval(interval);
});

// Reset
resetBtn.addEventListener("click", () => {
  running = false;
  clearInterval(interval);
  elapsedTime = 0;
  timer.textContent = "00:00:00";
  laps.innerHTML = "";
});

// Lap
lapBtn.addEventListener("click", () => {
  if (running) {
    let li = document.createElement("li");
    li.textContent = timer.textContent;
    laps.appendChild(li);
  }
});
