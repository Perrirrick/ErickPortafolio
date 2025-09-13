/* ----------- Fondo p5.js ----------- */
let sketch = function(p) {
  p.setup = function() {
    let canvas = p.createCanvas(window.innerWidth, window.innerHeight);
    canvas.parent("p5-background");
  };

  p.draw = function() {
    p.background("#2B3A32"); 
    p.noStroke();
    p.fill(242, 216, 194, 120); 
    p.ellipse(p.mouseX, p.mouseY, 60, 60);
  };

  p.windowResized = function() {
    p.resizeCanvas(window.innerWidth, window.innerHeight);
  };
};
new p5(sketch);

/* ----------- Tone.js ----------- */
const synth = new Tone.Synth({
  oscillator: { type: "sine" },
  envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 }
}).toDestination();

const scale = ["G4", "A4", "Bb4", "C5", "D5", "Eb5", "F5", "G5"];
let noteIndex = 0;

function playNextNote() {
  if (Tone.context.state !== "running") {
    Tone.start();
  }
  synth.triggerAttackRelease(scale[noteIndex], "8n");
  noteIndex = (noteIndex + 1) % scale.length;
}

/* ----------- Triángulos ----------- */
function createTriangle(x, y) {
  const colors = ["#F2D8C2", "#FCF8F3", "#E9E4D4", "#FFF6E5"];
  const tri = document.createElement("div");
  tri.className = "triangle";

  tri.style.left = x + "px";
  tri.style.top = y + "px";
  tri.style.borderLeft = "15px solid transparent";
  tri.style.borderRight = "15px solid transparent";
  tri.style.borderBottom = `30px solid ${colors[Math.floor(Math.random() * colors.length)]}`;

  document.body.appendChild(tri);
  setTimeout(() => tri.remove(), 1000);
}

document.body.addEventListener("click", (e) => {
  const card = document.getElementById("info-card");
  if (
    e.target.id === "cta-btn" ||
    e.target.closest("a") ||
    card.contains(e.target)
  ) return;

  playNextNote();
  createTriangle(e.clientX, e.clientY);
});

/* ----------- Botón abrir/cerrar modal ----------- */
const btn = document.getElementById("cta-btn");
const modal = document.getElementById("portfolio-modal");
const closeBtn = document.getElementById("close-btn");

btn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
