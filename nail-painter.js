/* Aperçu « Essayez votre teinte » : un pinceau pose la couleur choisie en trois passages. */
(() => {
  const shades = window.salon.shades || [];
  const section = document.getElementById("nuancier");
  if (!section) return;
  if (!shades.length) { section.hidden = true; return; }

  const base = "M90 300Q90 326 150 328Q210 326 210 300";
  const shapes = {
    "Amande": `${base}V190Q208 90 150 40Q92 90 90 190Z`,
    "Ovale": `${base}V150Q210 60 150 60Q90 60 90 150Z`,
    "Carré": `${base}V72Q210 58 196 58H104Q90 58 90 72Z`
  };
  const finishes = ["Brillant", "Mat"];
  const state = { shade: shades[0], shape: "Amande", finish: "Brillant" };

  const svg = section.querySelector("svg");
  const coat = svg.querySelector("#nail-coat");
  const shine = svg.querySelector("#nail-shine");
  const brush = svg.querySelector("#brush");
  const bristles = svg.querySelector("#brush-bristles");
  const strokes = [...svg.querySelectorAll(".polish-stroke")];
  const label = document.getElementById("painter-label");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !brush.animate;
  let run = 0;
  let painted = false;

  function describe() {
    label.textContent = `${state.shade.name} · ${state.shape} · ${state.finish}`;
    shine.style.opacity = painted && state.finish === "Brillant" ? 1 : 0;
  }
  function settle() {
    coat.style.fill = state.shade.color;
    for (const stroke of strokes) stroke.style.strokeDashoffset = 1;
    painted = true;
    describe();
  }
  async function paint() {
    const turn = ++run;
    const color = state.shade.color;
    for (const animation of svg.getAnimations?.({ subtree: true }) || []) animation.cancel();
    for (const stroke of strokes) { stroke.style.stroke = color; stroke.style.strokeDashoffset = 1; }
    bristles.style.fill = color;
    if (still) return settle();
    shine.style.opacity = 0;
    brush.style.opacity = 1;
    const timing = { duration: 640, easing: "cubic-bezier(.45,0,.25,1)", fill: "forwards" };
    for (const stroke of strokes) {
      const x = stroke.x1.baseVal.value;
      stroke.animate({ strokeDashoffset: [1, 0] }, timing);
      const pass = brush.animate({ transform: [`translate(${x}px,352px) rotate(5deg)`, `translate(${x}px,39px) rotate(5deg)`] }, timing);
      try { await pass.finished; } catch { return; }
      if (turn !== run) return;
      stroke.style.strokeDashoffset = 0;
    }
    brush.animate({ opacity: [1, 0], transform: ["translate(188px,39px) rotate(5deg)", "translate(215px,5px) rotate(14deg)"] },
      { duration: 380, easing: "ease-out" });
    brush.style.opacity = 0;
    settle();
  }

  function choices(hostId, items, className, current, render, pick) {
    const host = document.getElementById(hostId);
    for (const item of items) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.setAttribute("aria-pressed", String(item === current));
      render(button, item);
      button.addEventListener("click", () => {
        for (const other of host.children) other.setAttribute("aria-pressed", String(other === button));
        pick(item);
      });
      host.append(button);
    }
  }
  choices("painter-shades", shades, "swatch", state.shade, (button, shade) => {
    button.style.background = shade.color;
    button.title = shade.name;
    button.setAttribute("aria-label", shade.name);
  }, shade => { state.shade = shade; describe(); paint(); });
  choices("painter-shapes", Object.keys(shapes), "filter-btn", state.shape, (button, name) => { button.textContent = name; },
    name => { state.shape = name; setShape(); describe(); });
  choices("painter-finishes", finishes, "filter-btn", state.finish, (button, name) => { button.textContent = name; },
    name => { state.finish = name; describe(); });

  function setShape() {
    svg.querySelectorAll("[data-nail]").forEach(path => path.setAttribute("d", shapes[state.shape]));
  }
  setShape();
  describe();

  document.getElementById("painter-book").addEventListener("click", () => {
    const selected = document.getElementById("selected-service");
    selected.textContent = `Votre envie : ${label.textContent}. Indiquez-la lors de la réservation.`;
    selected.hidden = false;
    window.salonTrack?.("shade_select", { shade: state.shade.name, shape: state.shape, finish: state.finish });
  });

  // Première pose quand l'aperçu arrive à l'écran.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      paint();
    }, { threshold: 0.4 }).observe(svg);
  } else paint();
})();
