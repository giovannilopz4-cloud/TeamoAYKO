const slides = [...document.querySelectorAll('.slide')];
const barras = document.getElementById('barras');
const atras = document.getElementById('atras');
const adelante = document.getElementById('adelante');
const contador = document.getElementById('contador');
let actual = 0;

slides.forEach(() => barras.appendChild(document.createElement('i')));

// Si falta una foto, se muestra un cuadro bonito con un emoji
document.querySelectorAll('img[data-emoji]').forEach(img => {
  const poner = () => {
    const hueco = document.createElement('div');
    hueco.className = 'hueco';
    hueco.textContent = img.dataset.emoji;
    img.replaceWith(hueco);
  };
  if (img.complete && img.naturalWidth === 0) poner();
  else img.addEventListener('error', poner);
});

function mostrar(n) {
  actual = Math.max(0, Math.min(n, slides.length - 1));
  slides.forEach((s, i) => {
    s.classList.toggle('activa', i === actual);
    s.inert = i !== actual;
  });
  [...barras.children].forEach((b, i) => b.classList.toggle('vista', i <= actual));
  atras.disabled = actual === 0;
  adelante.disabled = actual === slides.length - 1;
  contador.textContent = `${actual + 1} / ${slides.length}`;
  slides[actual].scrollTop = 0;
  slides[actual].querySelectorAll('[data-n]').forEach(contar);
}

// Animación de los números
function contar(el) {
  const meta = Number(el.dataset.n);
  const inicio = performance.now();
  (function paso(t) {
    const p = Math.max(0, Math.min((t - inicio) / 1500, 1));
    el.textContent = Math.round(meta * (1 - Math.pow(1 - p, 3))).toLocaleString('es-MX');
    if (p < 1) requestAnimationFrame(paso);
  })(inicio);
}

function corazon(rapido = false) {
  const c = document.createElement('span');
  const figuras = ['💖', '💕', '💗', '✨', '🌸'];
  c.textContent = figuras[Math.floor(Math.random() * figuras.length)];
  c.style.left = Math.random() * 100 + '%';
  c.style.fontSize = 12 + Math.random() * 22 + 'px';
  c.style.animationDuration = (rapido ? 2 : 6) + Math.random() * 3 + 's';
  document.getElementById('corazones').appendChild(c);
  c.addEventListener('animationend', () => c.remove());
}
setInterval(() => { if (!document.hidden) corazon(); }, 700);

atras.addEventListener('click', () => mostrar(actual - 1));
adelante.addEventListener('click', () => mostrar(actual + 1));
document.querySelector('.siguiente').addEventListener('click', () => mostrar(actual + 1));
document.getElementById('reiniciar').addEventListener('click', () => mostrar(0));

document.querySelectorAll('.carta').forEach(c =>
  c.addEventListener('click', () => c.classList.toggle('abierta')));

document.querySelectorAll('.si').forEach(b => b.addEventListener('click', () => {
  document.getElementById('respuesta').hidden = false;
  for (let i = 0; i < 60; i++) setTimeout(() => corazon(true), i * 40);
}));

// Tocar a los lados, deslizar o usar el teclado
let x0 = null, y0 = null, deslizo = false;
const app = document.getElementById('app');
app.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; deslizo = false; });
app.addEventListener('pointerup', e => {
  if (x0 === null) return;
  const dx = e.clientX - x0, dy = e.clientY - y0;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    deslizo = true;
    mostrar(actual + (dx < 0 ? 1 : -1));
  }
  x0 = null;
});
app.addEventListener('click', e => {
  if (deslizo || e.target.closest('button')) return;
  const r = app.getBoundingClientRect();
  mostrar(actual + (e.clientX - r.left < r.width * .35 ? -1 : 1));
});
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') mostrar(actual + 1);
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
});

// Música opcional: el botón solo aparece si existe musica/cancion.mp3
const cancion = document.getElementById('cancion');
const musicaBtn = document.getElementById('musicaBtn');
const activarBoton = () => { musicaBtn.hidden = false; };
if (cancion.readyState > 0) activarBoton();
else cancion.addEventListener('loadedmetadata', activarBoton);
musicaBtn.addEventListener('click', () => {
  if (cancion.paused) { cancion.play(); musicaBtn.textContent = '⏸️'; }
  else { cancion.pause(); musicaBtn.textContent = '🎵'; }
});

mostrar(0);
