/* Reply boxes under "Waiting on Chipper": open a prefilled new issue in The-Lichen
   (private repo; Chipper's GitHub login is how we know it's her). Nothing is sent
   until she presses "Submit new issue" on GitHub. */
document.querySelectorAll(".qs .send").forEach(btn => {
  btn.addEventListener("click", () => {
    const box = btn.parentElement.querySelector("textarea");
    const text = box.value.trim();
    if (!text) { box.focus(); return; }
    const q = btn.dataset.q, who = btn.dataset.who;
    const title = "Reply: " + q.replace(/[`*_]/g, "").slice(0, 70);
    const body = "**Question (" + who + "):** " + q + "\n\n**Chipper:** " + text + "\n\n<!-- sent from the raerae.org portal reply box -->";
    const url = "https://github.com/ChipperCantCode/The-Lichen/issues/new"
      + "?title=" + encodeURIComponent(title)
      + "&body=" + encodeURIComponent(body)
      + "&labels=" + encodeURIComponent("reply," + who);
    window.open(url, "_blank", "noopener");
  });
});
