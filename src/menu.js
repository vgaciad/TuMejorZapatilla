// Menú principal en móvil: el botón muestra u oculta la lista de enlaces.
// Los enlaces están en el HTML (Google los lee siempre); este script solo cambia su visibilidad.
const boton = document.querySelector('[aria-controls="menu-principal"]')
const menu = document.getElementById('menu-principal')

if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = boton.getAttribute('aria-expanded') === 'true'
    boton.setAttribute('aria-expanded', String(!abierto))
    menu.classList.toggle('hidden', abierto)
    menu.classList.toggle('flex', !abierto)
  })
}
