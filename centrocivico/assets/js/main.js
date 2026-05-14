const botonSubir = document.querySelector('.boton-subir');

window.addEventListener('scroll', () => {
  botonSubir.classList.toggle('visible', window.scrollY > 500);
});

botonSubir.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
