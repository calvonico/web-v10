// The language menu, and the odometer that counts as the page is scrolled:
// it reads each stop's figure when the car on the road is level with it.
document.querySelector(".language select").addEventListener("change", (e) => location.assign(e.target.value));

(() => {
  const trip = document.querySelector(".trip");
  const car = trip.querySelector(".car");
  const strips = [...trip.querySelectorAll(".drum > span")];
  const labels = [...trip.querySelectorAll(".at")];
  const values = trip.dataset.stops.split(",").map(Number);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // Hold the figure for a moment on each side of a stop, so it can be read.
  const hold = 60;

  function reading() {
    const box = car.getBoundingClientRect();
    const y = box.top + box.height / 2;
    const at = labels.map((l) => {
      const b = l.getBoundingClientRect();
      return b.top + b.height / 2 - y;
    });
    const next = at.findIndex((d) => d > hold);
    if (next === 0) return values[0];
    if (next === -1) return values[values.length - 1];
    const from = at[next - 1] + hold;
    const to = at[next] - hold;
    if (from >= 0 || still.matches) return values[next - 1];
    return values[next - 1] + ((values[next] - values[next - 1]) * -from) / (to - from);
  }

  // Like a real counter: a drum only turns while the one to its right passes 9.
  function show(value) {
    strips.forEach((strip, i) => {
      const place = 10 ** (strips.length - 1 - i);
      const turns = value / place;
      const digit = Math.floor(turns) % 10;
      const roll = place === 1 ? 0 : Math.max(0, (turns % 1) - (1 - 1 / place)) * place;
      strip.style.transform = `translateY(${(-(digit + roll) * 100) / 11}%)`;
      strip.parentElement.classList.toggle("dim", value < place && place > 1);
    });
  }

  let waiting = false;
  const update = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      show(Math.round(reading()));
    });
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
