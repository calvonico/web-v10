// Scrolling makes the days go by: each drawing wears out as its band crosses
// the screen, and the button makes it new again.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const bands = [...document.querySelectorAll(".band")].map((el) => ({ el, name: el.dataset.card, from: 0, shown: -1 }));

function paint(b, d) {
  const c = cards[b.name](d);
  const key = JSON.stringify(c);
  if (key === b.shown) return;
  b.shown = key;
  b.el.querySelector(".art").innerHTML = picture(art, b.name, c.wear);
  for (const k of ["before", "number", "unit", "status"]) b.el.querySelector("." + k).textContent = c[k];
}
function wear(b) {
  if (still.matches) return 0.85;
  const r = b.el.getBoundingClientRect(), h = innerHeight;
  return Math.min(1.08, Math.max(0, (h * 0.95 - (r.top + r.height / 2)) / (h * 0.62)));
}
function update() {
  for (const b of bands) {
    if (b.busy) continue;
    const d = wear(b);
    // Made new by hand: it starts again from there. Going back up forgets it.
    if (d < b.from) b.from = 0;
    paint(b, b.from ? (d - b.from) : d);
  }
}
let waiting = false;
const ask = () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; update(); });
};
for (const b of bands) {
  b.el.querySelector("button").addEventListener("click", () => {
    const at = wear(b), start = b.from ? at - b.from : at, t0 = performance.now();
    b.from = at;
    if (still.matches) return paint(b, 0);
    b.busy = true;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 650);
      paint(b, start * (1 - k) ** 3);
      if (k < 1) requestAnimationFrame(step);
      else { b.busy = false; ask(); }
    };
    requestAnimationFrame(step);
  });
}
addEventListener("scroll", ask, { passive: true });
addEventListener("resize", ask);
update();
