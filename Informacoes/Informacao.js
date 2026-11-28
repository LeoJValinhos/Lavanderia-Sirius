const openContatoBtn = document.getElementById('openContatoBtn');
const closeContatoBtn = document.getElementById('closeContatoBtn');
const contatoOverlay = document.getElementById('contatoOverlay');

openContatoBtn.addEventListener('click', (e) => {
  e.preventDefault();
  contatoOverlay.classList.add('active');
});

closeContatoBtn.addEventListener('click', () => {
  contatoOverlay.classList.remove('active');
});

contatoOverlay.addEventListener('click', (event) => {
  if (event.target === contatoOverlay) {
    contatoOverlay.classList.remove('active');
  }
});

// CARROSSEL DE INFORMAÇÕES
document.addEventListener('DOMContentLoaded', () => {
  const carrossel = document.querySelector('.info-carrossel');
  if (!carrossel) return;

  const slides = carrossel.querySelectorAll('.info-slide');
  const dotsBox = carrossel.querySelector('.info-dots');
  let atual = 0;
  let timer;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
    b.addEventListener('click', () => { ir(i); reiniciar(); });
    dotsBox.appendChild(b);
  });
  const dots = dotsBox.querySelectorAll('button');
  dots[0].classList.add('active');

  function ir(n) {
    slides[atual].classList.remove('active');
    dots[atual].classList.remove('active');
    atual = (n + slides.length) % slides.length;
    slides[atual].classList.add('active');
    dots[atual].classList.add('active');
  }

  function reiniciar() {
    clearInterval(timer);
    timer = setInterval(() => ir(atual + 1), 5000);
  }

  carrossel.querySelector('.info-anterior').addEventListener('click', () => { ir(atual - 1); reiniciar(); });
  carrossel.querySelector('.info-proximo').addEventListener('click', () => { ir(atual + 1); reiniciar(); });

  // deslizar no celular
  let x0 = null;
  carrossel.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  carrossel.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { ir(atual + (dx < 0 ? 1 : -1)); reiniciar(); }
    x0 = null;
  });

  reiniciar();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') contatoOverlay.classList.remove('active');
});
