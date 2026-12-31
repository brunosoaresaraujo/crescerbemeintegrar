// Dispara as entradas (fotos, textos e títulos) quando aparecem na tela, e move a lanterna das fotos
function revealOnScroll() {
  const items = document.querySelectorAll('[data-reveal], .rise, [data-split]:not(.hero__title)');
  if (!('IntersectionObserver' in window)) return items.forEach(el => el.classList.add('is-visible'));
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-visible');
    observer.unobserve(e.target);
  }), { threshold: .2 });
  items.forEach(el => observer.observe(el));

  document.querySelectorAll('.photo').forEach(photo => photo.addEventListener('pointermove', e => {
    const box = photo.getBoundingClientRect();
    photo.style.setProperty('--x', `${e.clientX - box.left}px`);
    photo.style.setProperty('--y', `${e.clientY - box.top}px`);
  }));
}
