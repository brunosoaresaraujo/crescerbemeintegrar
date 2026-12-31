// Divide o título em palavras e letras, mantendo o texto legível para leitores de tela
function splitText(el) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.textContent.trim();
  let i = 0;
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(' ').map(word =>
    `<span class="word" aria-hidden="true">${[...word].map(c => `<span class="char" style="--i:${i++}">${c}</span>`).join('')}</span>`
  ).join(' ');
}
