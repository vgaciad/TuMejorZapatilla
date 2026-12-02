// Comparador de la home: filtra por tipo y ordena las filas de la tabla.
// Todas las filas ya están escritas en el HTML; aquí solo se ocultan o se reordenan.
const tabla = document.getElementById('comparador')

if (tabla) {
  const cuerpo = tabla.querySelector('tbody')
  const filas = [...cuerpo.rows]
  const botones = document.querySelectorAll('[data-filtro]')
  const orden = document.getElementById('orden-comparador')
  const contador = document.getElementById('contador-comparador')

  let filtro = 'todas'

  const actualizar = () => {
    // 1. Ordenar: por precio o peso (de menor a mayor) o en el orden original
    const criterio = orden.value
    const ordenadas = criterio === 'original'
      ? filas
      : [...filas].sort((a, b) => Number(a.dataset[criterio]) - Number(b.dataset[criterio]))
    ordenadas.forEach((fila) => cuerpo.append(fila))

    // 2. Filtrar: ocultar las filas que no son del tipo elegido
    let visibles = 0
    filas.forEach((fila) => {
      const mostrar = filtro === 'todas' || fila.dataset.categoria === filtro
      fila.hidden = !mostrar
      if (mostrar) visibles++
    })
    contador.textContent = `Mostrando ${visibles} modelos`
  }

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      filtro = boton.dataset.filtro
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)))
      actualizar()
    })
  })

  orden.addEventListener('change', actualizar)
}
