const boton = document.querySelector('#tema');
function mostrarTema(claro) {
  document.body.classList.toggle('claro', claro);
  boton.textContent = claro ? 'Modo oscuro' : 'Modo claro';
}
mostrarTema(localStorage.getItem('tema') === 'claro');
boton.addEventListener('click', () => {
  const claro = !document.body.classList.contains('claro');
  mostrarTema(claro);
  localStorage.setItem('tema', claro ? 'claro' : 'oscuro');
});
