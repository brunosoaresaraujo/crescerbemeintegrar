// Folhas da árvore: [x, y, raio, cor, atraso em segundos]
const LEAVES = [
  [195, 282, 82, 'lime', 1.55], [150, 446, 70, 'sage', 1.8], [238, 598, 40, 'lime', 1.75],
  [352, 668, 34, 'sage', 2.0], [568, 110, 56, 'sage', 1.9], [396, 132, 46, 'sage', 2.05],
  [308, 232, 26, 'lime', 2.1], [494, 156, 24, 'lime', 2.15], [654, 186, 34, 'lime', 2.2],
  [342, 392, 38, 'sage', 2.25]
];

function growTree(svg, area) {
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs, parent) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return parent.appendChild(node);
  };

  const leaves = LEAVES.map(([x, y, r, color, t], i) => {
    const leaf = make('g', { class: 'leaf' }, svg.querySelector('.tree__leaves'));
    const sway = make('g', { class: 'leaf__sway', style: `--dur:${3 + (i % 4) * .6}s;--phase:-${i * .7}s` }, leaf);
    const pop = make('g', { class: 'leaf__pop', style: `--t:${t}s` }, sway);
    make('circle', { cx: x + 3, cy: y + 5, r, fill: '#8C9A62' }, pop);
    make('circle', { cx: x, cy: y, r, fill: `url(#${color})` }, pop);
    pop.addEventListener('pointerenter', () => {
      pop.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }],
        { duration: 700, easing: 'ease-out' }
      );
    });
    return { el: leaf, depth: r / 82 };
  });

  if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  // Parallax das folhas e posição da luz
  let frame;
  area.addEventListener('pointermove', ({ clientX, clientY }) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = area.getBoundingClientRect();
      const nx = (clientX - box.left) / box.width - .5;
      const ny = (clientY - box.top) / box.height - .5;
      area.style.setProperty('--mx', `${clientX - box.left}px`);
      area.style.setProperty('--my', `${clientY - box.top}px`);
      leaves.forEach(({ el, depth }) => {
        el.style.setProperty('--px', `${(nx * 28 * depth).toFixed(1)}px`);
        el.style.setProperty('--py', `${(ny * 20 * depth).toFixed(1)}px`);
      });
    });
  });
}
