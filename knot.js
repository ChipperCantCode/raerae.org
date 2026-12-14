/* The knot in the wood: a playful "Are you Chipper?" door to the portal.
   NOT real security. The portal page is public on GitHub; this only keeps
   casual visitors from wandering in. The passphrase is never stored here,
   only its SHA-256 hash (in /knot.json), set by Chipper on her own computer. */
(function () {
  const KEY = "raerae-knot-ok";
  const isPortal = /\/portal\/?(index\.html)?$/.test(location.pathname);

  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text.trim()));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  async function storedHash() {
    try {
      const r = await fetch("/knot.json", { cache: "no-store" });
      const j = await r.json();
      return j.sha256 || null;
    } catch (e) { return null; }
  }

  function buildDialog() {
    const d = document.createElement("dialog");
    d.className = "knot-dialog";
    d.setAttribute("aria-labelledby", "knot-q");
    d.innerHTML =
      '<form method="dialog" class="knot-form">' +
      '<p id="knot-q" class="knot-q">Are you Chipper?</p>' +
      '<input type="password" id="knot-in" autocomplete="current-password" aria-label="Your answer" required>' +
      '<p class="knot-msg" role="status" aria-live="polite"></p>' +
      '<div class="knot-btns"><button type="button" class="knot-no">' + (isPortal ? "Back to the cabinet" : "Not me") + '</button>' +
      '<button type="submit" class="knot-yes">Yes</button></div></form>';
    document.body.appendChild(d);
    const input = d.querySelector("#knot-in"), msg = d.querySelector(".knot-msg");
    d.querySelector(".knot-no").addEventListener("click", () => {
      if (isPortal) location.href = "/"; else d.close();
    });
    d.addEventListener("cancel", e => { if (isPortal) { e.preventDefault(); location.href = "/"; } });
    d.querySelector("form").addEventListener("submit", async e => {
      e.preventDefault();
      const want = await storedHash();
      if (!want) { pass(); return; }            // not set up yet: the door is open
      if ((await sha256(input.value)) === want) { pass(); }
      else { msg.textContent = "The wood stays shut. 🌰"; input.select(); }
    });
    function pass() {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      d.close();
      if (isPortal) document.documentElement.classList.remove("knot-locked");
      else location.href = "/portal/";
    }
    return d;
  }

  function ask() {
    const d = document.querySelector(".knot-dialog") || buildDialog();
    d.showModal();
    setTimeout(() => d.querySelector("#knot-in").focus(), 50);
  }

  function ok() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }

  if (isPortal) {
    storedHash().then(h => {
      if (!h || ok()) { document.documentElement.classList.remove("knot-locked"); return; }
      ask();
    });
  } else {
    const knot = document.querySelector(".knot");
    if (knot) knot.addEventListener("click", () => (ok() ? (location.href = "/portal/") : ask()));
  }
})();
