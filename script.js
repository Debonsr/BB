/* =========================================================
   Config
========================================================= */
const PASSWORD = "2324";
const DATING_START = new Date("2026-05-23T00:00:00");
const MET_DATE = new Date("2026-03-10T00:00:00");

/* =========================================================
   Lock screen
========================================================= */
const lockScreen = document.getElementById("lockScreen");
const mainSite = document.getElementById("mainSite");
const lockForm = document.getElementById("lockForm");
const passwordInput = document.getElementById("passwordInput");
const lockError = document.getElementById("lockError");
const lockCard = document.querySelector(".lock-card");
const hintButton = document.getElementById("hintButton");
const hintText = document.getElementById("hintText");

hintButton.addEventListener("click", () => {
  hintText.classList.toggle("show");
});

lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (passwordInput.value.trim() === PASSWORD) {
    unlockSite();
  } else {
    lockError.classList.add("show");
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth; // restart animation
    lockCard.classList.add("shake");
    passwordInput.value = "";
    passwordInput.focus();
  }
});

function unlockSite() {
  lockScreen.style.transition = "opacity 0.6s ease";
  lockScreen.style.opacity = "0";
  setTimeout(() => {
    lockScreen.remove();
    mainSite.hidden = false;
    initRevealObserver();
    startCounters();
  }, 550);
}

/* =========================================================
   Music toggle
========================================================= */
const musicToggle = document.getElementById("musicToggle");
const bgAudio = document.getElementById("bgAudio");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (isPlaying) {
    bgAudio.pause();
    musicToggle.querySelector(".music-label").textContent = "Play our song";
  } else {
    bgAudio.play().catch(() => {
      musicToggle.querySelector(".music-label").textContent = "Add fearless.mp3 to /assets";
    });
    musicToggle.querySelector(".music-label").textContent = "Pause our song";
  }
  isPlaying = !isPlaying;
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
});

/* =========================================================
   Live counters
========================================================= */
function startCounters() {
  updateCounters();
  setInterval(updateCounters, 1000 * 30); // refresh every 30s, minutes-level precision
}

function updateCounters() {
  writeDiff(DATING_START, "datingDays", "datingHours", "datingMinutes");
  writeDiff(MET_DATE, "metDays", "metHours", "metMinutes");
}

function writeDiff(from, dayId, hourId, minId) {
  const now = new Date();
  let diffMs = now - from;
  if (diffMs < 0) diffMs = 0;

  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  document.getElementById(dayId).textContent = days.toLocaleString();
  document.getElementById(hourId).textContent = hours;
  document.getElementById(minId).textContent = minutes;
}

/* =========================================================
   Scroll reveal
========================================================= */
function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   Ambient floating hearts / tulips / hydrangeas
========================================================= */
const bloomField = document.getElementById("bloomField");

const HEART_SVG = `<svg viewBox="0 0 32 29" width="100%" height="100%"><path d="M16 29 2.5 16.5C-2 12 0 4 7 2.5c4-1 7 1 9 4 2-3 5-5 9-4 7 1.5 9 9.5 4.5 14z" fill="currentColor"/></svg>`;

const TULIP_SVG = `<svg viewBox="0 0 40 60" width="100%" height="100%">
  <path d="M20 26c-6 0-9-6-8-13 3 3 5 4 8 4s5-1 8-4c1 7-2 13-8 13z" fill="#ff6f61"/>
  <path d="M20 26c-4 2-6 6-6 10 2-2 4-3 6-3s4 1 6 3c0-4-2-8-6-10z" fill="#e0568a"/>
  <path d="M20 26v30" stroke="#5b8a4a" stroke-width="2.5" fill="none"/>
  <path d="M20 40c-6-2-9 2-9 6 5 1 8-2 9-6z" fill="#6ea559"/>
</svg>`;

const HYDRANGEA_SVG = `<svg viewBox="0 0 60 60" width="100%" height="100%">
  <g fill="#a78bd1">
    <circle cx="30" cy="14" r="7"/>
    <circle cx="14" cy="26" r="7"/>
    <circle cx="46" cy="26" r="7"/>
    <circle cx="22" cy="40" r="7"/>
    <circle cx="38" cy="40" r="7"/>
    <circle cx="30" cy="30" r="7"/>
  </g>
</svg>`;

const SHAPES = [HEART_SVG, HEART_SVG, TULIP_SVG, HYDRANGEA_SVG];
const BLOOM_COUNT = 22;

function buildBloomField() {
  for (let i = 0; i < BLOOM_COUNT; i++) {
    const el = document.createElement("div");
    el.className = "bloom";
    el.innerHTML = SHAPES[Math.floor(Math.random() * SHAPES.length)];

    const size = 16 + Math.random() * 28;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.left = `${Math.random() * 100}vw`;
    el.style.color = Math.random() > 0.5 ? "#f4a6c1" : "#e0568a";
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
    el.style.setProperty("--spin", `${(Math.random() - 0.5) * 90}deg`);

    const duration = 14 + Math.random() * 16;
    const delay = Math.random() * 20;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `-${delay}s`;

    bloomField.appendChild(el);
  }
}

buildBloomField();
