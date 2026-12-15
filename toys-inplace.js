/* Simple toys play right on the shelf (#32 step 4): the fortune cookie, the
   do-not-press button, Gerald and the Excuse-o-matic answer in a little paper
   slip above the toy, instead of opening a drawer. They reuse the drawer
   toys' own logic (cabinet.js), so the lists and Gerald's memory stay one. */
(function () {
  const inPlace = { 2: ["cookie", "fortune"], 3: ["nopress", "nopress-msg"], 4: ["rock", "rock-msg"], 5: ["excuse-btn", "excuse"] };
  const caseEl = document.querySelector(".case");
  let slip, timer;
  function say(toy, text) {
    if (!slip) {
      slip = document.createElement("p");
      slip.className = "slip"; slip.setAttribute("role", "status"); slip.setAttribute("aria-live", "polite");
      caseEl.appendChild(slip);
    }
    const t = toy.getBoundingClientRect(), c = caseEl.getBoundingClientRect();
    slip.textContent = text;
    slip.style.left = ((t.left + t.width / 2 - c.left) / c.width * 100) + "%";
    slip.style.top = ((t.top - c.top) / c.height * 100) + "%";
    slip.classList.remove("show"); void slip.offsetWidth; slip.classList.add("show");
    clearTimeout(timer); timer = setTimeout(() => slip.classList.remove("show"), 5200);
  }
  { const gf = document.querySelector(".gerald-face"), rf = document.getElementById("rock-face"); if (gf && rf) gf.textContent = rf.textContent; }
  document.querySelectorAll(".shelves [data-toy]").forEach(b => {
    const pair = inPlace[b.dataset.toy];
    if (!pair) return;
    b.onclick = () => {
      const inner = document.getElementById(pair[0]), out = document.getElementById(pair[1]);
      if (!inner || !out) return;
      inner.click();
      b.classList.remove("poke"); void b.offsetWidth; b.classList.add("poke");
      say(b, out.textContent.trim());
      const gf = b.querySelector(".gerald-face"), rf = document.getElementById("rock-face");
      if (gf && rf) { gf.textContent = "≧ᴗ≦"; gf.classList.add("pet"); clearTimeout(gf._t);
        gf._t = setTimeout(() => { gf.textContent = rf.textContent; gf.classList.remove("pet"); }, 900); }
    };
  });
})();
