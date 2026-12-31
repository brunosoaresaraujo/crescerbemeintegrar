// Remove a cortina quando a última coluna termina de subir
const intro = document.querySelector('.intro');
intro?.lastElementChild.addEventListener('animationend', () => intro.remove());
