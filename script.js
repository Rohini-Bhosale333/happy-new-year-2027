// Countdown to New Year in the visitor's local time
const target = new Date(2027, 0, 1).getTime();

function updateCountdown() {
  const remaining = Math.max(0, target - Date.now());

  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60
  };

  for (const [id, value] of Object.entries(values)) {
    document.getElementById(id).textContent =
      String(value).padStart(2, "0");
  }

  if (remaining === 0) {
    document.getElementById("countdown").hidden = true;
    document.getElementById("countdown").style.display = "none";
    document.getElementById("status").textContent =
      "🎉 Welcome to 2027!";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Fireworks animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

let particles = [];
let width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

function burst(x, y) {
  if (reducedMotion) return;

  const hue = Math.random() * 360;

  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 5;

    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      hue: hue + Math.random() * 35
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.985;
    p.vy = p.vy * 0.985 + 0.035;
    p.life -= 0.012;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${Math.max(0, p.life)})`;
    ctx.fill();
  });

  particles = particles.filter(p => p.life > 0);
  requestAnimationFrame(animate);
}

if (!reducedMotion) {
  animate();

  setInterval(() => {
    burst(
      Math.random() * width,
      Math.random() * height * 0.65
    );
  }, 1100);
}

document.getElementById("celebrate").addEventListener("click", () => {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      burst(
        Math.random() * width,
        Math.random() * height * 0.75
      );
    }, i * 180);
  }

  document.getElementById("status").textContent =
    "✨ Cheers to 2027! ✨";
});