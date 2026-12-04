// ==========================================================
// 1. Settings (easy to tweak)
// ==========================================================
const MESSAGES = [
  "Are you really sure? 🥺",
  "Please think again! 💗",
  "Not even a little bit? 🥹",
  "You're breaking my heart! 💔",
  "Maybe YES is the better choice? 😏",
  "One tiny YES, please? 💖",
  "I'll share my snacks with you! 🍪",
  "Look at that big shiny YES button! ✨",
  "My heart is doing a sad little dance 🥀",
  "Pretty please with a cherry on top? 🍒"
];

const YES_GROWTH = 0.18;   // how much YES grows per NO click
const NO_SHRINK = 0.12;    // how much NO shrinks per NO click
const NO_MIN_SCALE = 0.25; // NO never gets smaller than this

const HEARTS = ["💖", "💗", "💕", "💘", "🤍", "💞"];
const CONFETTI_COLORS = ["#ff6b97", "#ffc9d9", "#e6dcff", "#d7f5e8", "#fff0a8", "#ffffff"];

// ==========================================================
// 2. Grab the elements we need
// ==========================================================
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const celebration = document.getElementById("celebration");
const resetBtn = document.getElementById("resetBtn");
const heartsLayer = document.getElementById("heartsLayer");
const celebrationLayer = document.getElementById("celebrationLayer");

const START_QUESTION = question.textContent;
let noClicks = 0;

// Small helper: random number between min and max
const random = (min, max) => Math.random() * (max - min) + min;

// ==========================================================
// 3. NO button: shrink it, grow YES, change the question
// ==========================================================
function handleNo() {
  noClicks++;

  // Smooth sizing: CSS transitions do the animation for us
  yesBtn.style.setProperty("--yes-scale", 1 + noClicks * YES_GROWTH);
  noBtn.style.setProperty("--no-scale", Math.max(NO_MIN_SCALE, 1 - noClicks * NO_SHRINK));

  // Show the next message (loops back to the start if we run out)
  setQuestion(MESSAGES[(noClicks - 1) % MESSAGES.length]);
}

function setQuestion(text) {
  question.textContent = text;
  question.classList.remove("pop");
  void question.offsetWidth;        // restarts the CSS animation
  question.classList.add("pop");
}

// ==========================================================
// 4. YES button: celebrate!
// ==========================================================
function handleYes() {
  question.hidden = true;
  buttons.hidden = true;
  celebration.hidden = false;

  launchConfetti(70);
  launchHeartBurst(28);
}

function launchConfetti(count) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = random(0, 100) + "vw";
    piece.style.background = CONFETTI_COLORS[Math.floor(random(0, CONFETTI_COLORS.length))];
    piece.style.animationDuration = random(2.5, 4.5) + "s";
    piece.style.animationDelay = random(0, 1.2) + "s";
    piece.style.setProperty("--drift", random(-120, 120) + "px");
    piece.style.setProperty("--spin", random(360, 1080) + "deg");
    addAndCleanUp(piece, celebrationLayer);
  }
}

function launchHeartBurst(count) {
  for (let i = 0; i < count; i++) {
    createHeart(celebrationLayer, random(1.5, 3), random(2.5, 5), random(0, 1.2));
  }
}

// ==========================================================
// 5. Floating hearts (background + celebration)
// ==========================================================
function createHeart(layer, sizeRem, duration, delay = 0) {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = HEARTS[Math.floor(random(0, HEARTS.length))];
  heart.style.left = random(2, 96) + "vw";
  heart.style.fontSize = sizeRem + "rem";
  heart.style.animationDuration = duration + "s";
  heart.style.animationDelay = delay + "s";
  heart.style.setProperty("--drift", random(-60, 60) + "px");
  heart.style.setProperty("--spin", random(-30, 30) + "deg");
  addAndCleanUp(heart, layer);
}

// Adds an element, then removes it when its animation ends
function addAndCleanUp(element, layer) {
  layer.appendChild(element);
  element.addEventListener("animationend", () => element.remove());
}

// A gentle stream of hearts in the background
setInterval(() => {
  if (!document.hidden) createHeart(heartsLayer, random(1, 2), random(8, 14));
}, 900);

// ==========================================================
// 6. Reset: play again
// ==========================================================
function handleReset() {
  noClicks = 0;
  yesBtn.style.setProperty("--yes-scale", 1);
  noBtn.style.setProperty("--no-scale", 1);

  question.textContent = START_QUESTION;
  question.hidden = false;
  buttons.hidden = false;
  celebration.hidden = true;
  celebrationLayer.innerHTML = "";
}

// ==========================================================
// 7. Listen for clicks and taps
// ==========================================================
noBtn.addEventListener("click", handleNo);
yesBtn.addEventListener("click", handleYes);
resetBtn.addEventListener("click", handleReset);
