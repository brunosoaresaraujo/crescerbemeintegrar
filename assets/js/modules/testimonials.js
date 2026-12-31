// Gira a pilha de depoimentos; avança sozinha e pausa com mouse ou foco
function voiceStack(root) {
  if (!root) return;
  const cards = [...root.querySelectorAll('.voice')];
  const count = root.querySelector('.voices__count');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0, timer, visible = false, held = false;

  const render = () => {
    cards.forEach((card, i) => {
      const pos = (i - current + cards.length) % cards.length;
      card.dataset.pos = pos;
      card.setAttribute('aria-hidden', pos !== 0);
    });
    count.textContent = `${current + 1} de ${cards.length}`;
  };
  const go = step => { current = (current + step + cards.length) % cards.length; render(); };
  const play = () => {
    clearInterval(timer);
    if (visible && !held && !still) timer = setInterval(() => go(1), 7000);
  };

  root.querySelectorAll('[data-step]').forEach(btn =>
    btn.addEventListener('click', () => { go(Number(btn.dataset.step)); play(); }));
  const hold = value => () => { held = value; play(); };
  root.addEventListener('pointerenter', hold(true));
  root.addEventListener('pointerleave', hold(false));
  root.addEventListener('focusin', hold(true));
  root.addEventListener('focusout', hold(false));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }, { threshold: .4 }).observe(root);
  render();
}
