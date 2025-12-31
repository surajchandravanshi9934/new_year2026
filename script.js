
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const music = document.getElementById("bgMusic");
const btn = document.getElementById("playBtn");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["#ff004c", "#00eaff", "#ffe600", "#00ff6a", "#ff7b00"];
let particles = [];

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;
  for (let i = 0; i < 80; i++) {
    particles.push({
      x,
      y,
      r: Math.random() * 3 + 1,
      dx: Math.cos(i) * Math.random() * 4,
      dy: Math.sin(i) * Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 100
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.dx;
    p.y += p.dy;
    p.life--;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    if (p.life <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}

btn.addEventListener("click", () => {
  music.play();
  btn.style.display = "none";
  setInterval(createFirework, 800);
  animate();
});

window.onresize = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};
