// ---------- Homepage toys ----------
// Each toy is its own little block. Want to add your own fortunes or
// excuses? Just add lines to the lists below.

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Small helper: localStorage can be blocked (private windows etc.),
// so every read/write is wrapped so the page never breaks.
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ---- Fortune cookie ----
const fortunes = [
  "You will find a snack you forgot you had.",
  "A pigeon is thinking about you right now. Respectfully.",
  "Today is a good day to rename your Wi-Fi.",
  "The next door you open will be a door.",
  "You are the main character, but in a cozy indie film.",
  "Someone will laugh at your joke a full five seconds late.",
  "Drink some water. That's it. That's the fortune.",
  "Your houseplants believe in you.",
  "Great things are coming. Slowly. Like a cat walking past.",
  "Help! I'm trapped in a fortune cookie factory! (Just kidding.)",
  "You will soon be mildly delighted.",
  "Avoid stairs that weren't there yesterday.",
];

const cookie = document.getElementById("cookie");
const fortune = document.getElementById("fortune");
cookie.addEventListener("click", () => {
  cookie.classList.remove("crack");
  void cookie.offsetWidth; // restarts the animation
  cookie.classList.add("crack");
  fortune.textContent = pick(fortunes);
});

// ---- Do not press ----
const pressLines = [
  "Hey. It said not to.",
  "Okay, that's twice.",
  "I'm not mad. I'm just disappointed.",
  "Fine. FINE. Nothing happens. Happy?",
  "...",
  "You're still here?",
  "I've alerted the authorities. (The authorities are a cat.)",
  "Please. I have a family of buttons.",
  "You've unlocked: absolutely nothing.",
  "Okay, you win. You may now press freely.",
];

const noPress = document.getElementById("nopress");
const noPressMsg = document.getElementById("nopress-msg");
let presses = 0;
noPress.addEventListener("click", () => {
  noPressMsg.textContent =
    presses < pressLines.length
      ? pressLines[presses]
      : `Press #${presses + 1}. You absolute legend.`;
  presses++;
  noPress.closest(".drawer").classList.remove("shake");
  void noPress.offsetWidth;
  noPress.closest(".drawer").classList.add("shake");
});

// ---- Gerald the pet rock ----
const rock = document.getElementById("rock");
const rockFace = document.getElementById("rock-face");
const rockMsg = document.getElementById("rock-msg");
const faces = ["•ᴗ•", "^ᴗ^", "◕ᴗ◕", "ᵔᴥᵔ", "≧ᴗ≦", "♥ᴗ♥"];
let pets = load("gerald-pets", 0);

function showGerald() {
  rockFace.textContent = faces[Math.min(Math.floor(pets / 5), faces.length - 1)];
  let mood = "Gerald remembers.";
  if (pets >= 100) mood = "Gerald has ascended.";
  else if (pets >= 30) mood = "Gerald considers you family.";
  else if (pets >= 10) mood = "Gerald is warming up to you.";
  rockMsg.textContent = `Petted ${pets} time${pets === 1 ? "" : "s"}. ${mood}`;
}
rock.addEventListener("click", () => {
  pets++;
  save("gerald-pets", pets);
  showGerald();
});
showGerald();

// ---- Excuse-o-matic ----
const excuseStart = [
  "I can't, my",
  "Sorry, I'd love to, but my",
  "Unfortunately my",
  "I would, except my",
];
const excuseWho = [
  "goldfish", "neighbor's llama", "inner child", "smart fridge",
  "sourdough starter", "horoscope", "imaginary band", "left sock",
];
const excuseWhat = [
  "is having a crisis about the moon.",
  "has scheduled a very important nap for me.",
  "needs emotional support during a software update.",
  "has challenged me to a staring contest.",
  "is learning the accordion and needs an audience.",
  "says Mercury is in retrograde (it is not).",
  "has locked me out of my own house.",
  "is throwing itself a surprise party.",
];

const excuseBtn = document.getElementById("excuse-btn");
const excuseOut = document.getElementById("excuse");
excuseBtn.addEventListener("click", () => {
  excuseOut.textContent = `${pick(excuseStart)} ${pick(excuseWho)} ${pick(excuseWhat)}`;
});

// ---- Doodle pad ----
const canvas = document.getElementById("doodle");
const ctx = canvas.getContext("2d");
let color = "#3b2a20";
let hue = 0;
let drawing = false;
let last = null;

ctx.lineWidth = 6;
ctx.lineCap = "round";
ctx.lineJoin = "round";

// Converts a mouse/finger position into canvas coordinates
// (the canvas is resized by CSS, so we have to scale).
function point(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (canvas.width / r.width),
    y: (e.clientY - r.top) * (canvas.height / r.height),
  };
}

canvas.addEventListener("pointerdown", (e) => {
  drawing = true;
  last = point(e);
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  const p = point(e);
  if (color === "rainbow") {
    hue = (hue + 4) % 360;
    ctx.strokeStyle = `hsl(${hue} 90% 60%)`;
  } else {
    ctx.strokeStyle = color;
  }
  ctx.beginPath();
  ctx.moveTo(last.x, last.y);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
  last = p;
});
["pointerup", "pointercancel", "pointerleave"].forEach((ev) =>
  canvas.addEventListener(ev, () => (drawing = false))
);

const swatches = document.querySelectorAll("#swatches [data-color]");
swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    color = btn.dataset.color;
  });
});
swatches[0].classList.add("active");

document.getElementById("clear").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// ---- Jar of fireflies ----
const night = document.getElementById("night");
const jar = document.getElementById("jar");
const MAX_FIREFLIES = 40;

jar.addEventListener("click", () => {
  const fly = document.createElement("span");
  fly.className = "firefly";
  fly.style.left = "50%";
  fly.style.top = "80%";
  fly.style.animationDelay = `${Math.random() * 1.5}s`;
  night.appendChild(fly);

  // Let it drift up to a random spot in the sky
  requestAnimationFrame(() => {
    fly.style.transition = "left 3s ease-out, top 3s ease-out";
    fly.style.left = `${5 + Math.random() * 90}%`;
    fly.style.top = `${5 + Math.random() * 60}%`;
  });

  // Keep the sky from getting too crowded
  const all = night.querySelectorAll(".firefly");
  if (all.length > MAX_FIREFLIES) all[0].remove();
});
