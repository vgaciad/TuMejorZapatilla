// Convierte las fotos originales (imagenes-originales/, fuera de git) a WebP
// con el nombre descriptivo y las medidas exactas que usa cada página.
// Uso: npm run imagenes
import fs from 'node:fs'
import sharp from 'sharp'

const ORIGEN = 'imagenes-originales'
const DESTINO = 'public/img'
const CALIDAD = 78

// [nombre final, id de la foto en Unsplash (o dos ids para un montaje), ancho, alto]
const imagenes = [
  // Home y categorías
  ['hero-pared-zapatillas-colores', 'O8_sTTWaJ14', 1600, 900],
  ['categoria-zapatillas-urbanas', 'IJlnDTT1UDk', 800, 600],
  ['categoria-zapatillas-running', 'j5kEQ1JLqZk', 800, 600],
  ['categoria-zapatillas-trail', 'a_Novfyg9Xs', 800, 600],
  ['categoria-zapatillas-ciclismo', 'nhR48QMgRRU', 800, 600],
  // Silo urbanas
  ['zapatillas-urbanas-cabecera', 'yNSVOtXc8Qw', 1600, 700],
  ['estilo-urbanas-skate', 'dii63f3gETw', 800, 600],
  ['estilo-urbanas-retro-running', 'XqQwigfqje4', 800, 600],
  ['estilo-urbanas-lona', 'rwuJssLWqkk', 800, 600],
  ['mejores-zapatillas-urbanas-2027', 'joHasPcobwg', 1600, 800],
  ['zapatilla-urbana-piel-blanca-detalle', 'ikx-OFw-hVo', 800, 600],
  ['zapatillas-blancas-piel-lona', '0eVzM8_Ru8I', 1600, 700],
  ['air-force-1-vs-stan-smith', ['7fEgCk-1Hkw', 'BeClz11lyXY'], 1600, 800],
  // Silo running, trail y ciclismo
  ['zapatillas-running-asfalto', 'XiZ7pRvCzro', 1600, 700],
  ['zapatillas-running-principiantes', 'Y0woUmyxGrw', 1600, 800],
  ['zapatillas-trail-sendero-montana', 'XFneC_rHR48', 1600, 700],
  ['zapatillas-ciclismo-carretera-calas', 'jMSo9_FTgTU', 1600, 700],
  ['zapatillas-mtb-pedal-barro', 'G08lAVgXG4Y', 1600, 700],
  ['zapatillas-spinning-bicicletas', '9FBx4LwGpFc', 800, 600],
  // Ofertas y guías
  ['ofertas-cajas-zapatillas', 'dgQlc0Wiwx4', 1600, 700],
  ['guias-elegir-zapatillas', 'KQ1n6HzSahY', 1600, 700],
  ['medir-pie-talla-zapatillas', 'VdB1EHqEzX0', 1200, 700],
  ['limpiar-zapatillas-blancas-cepillo', 'DqHhn-N2Nt0', 1200, 700],
  ['zapatillas-blancas-cepillo-limpiador', 'Z0KXvonqYZc', 800, 500],
  ['suela-zapatilla-running-vs-trail', ['ozIjZd7ZZ9s', '26tHAncRbsU'], 1200, 700],
  // Productos (cuadradas)
  ['nike-air-force-1-blanca', 'wFNTfYo9Vnc', 800, 800],
  ['adidas-samba-og', 'fIflxqqzBQY', 800, 800],
  ['new-balance-550', 'goYYamcwi1Q', 800, 800],
  ['veja-campo', 'puP3ZeqXvDM', 800, 800],
  ['adidas-stan-smith', 'BeClz11lyXY', 800, 800],
  ['converse-chuck-70', 'dOCjH4GNxj0', 800, 800],
  ['vans-old-skool', 'PPCxeroNsPA', 800, 800],
  ['zapatilla-running-malla-rosa', 'Fd24fpdxJsQ', 800, 800],
  ['asics-gel-cumulus', 'A4579vLezz8', 800, 800],
  ['nike-pegasus', 'LxVxPA1LOVM', 800, 800],
  ['corredor-zapatillas-ritmo', '9orpQvNujSM', 800, 800],
  ['hoka-clifton', 'gIUoWrD_bZ8', 800, 800],
  ['saucony-ride', 'W_uDEmTq0po', 800, 800],
  ['zapatillas-trail-embarradas', 'A2dnBl9LafE', 800, 800],
  ['zapatilla-trail-barro-suelo', '26tHAncRbsU', 800, 800],
  ['corredora-trail-sendero', 'xtZc0f1wt4Y', 800, 800],
  ['specialized-torch-carretera', '_8LfrlY9hdQ', 800, 800],
  ['zapatilla-ciclismo-carretera-blanca', '-JsLU0kIA04', 800, 800],
  ['zapatilla-ciclismo-calas-pedal', 'eKTZxPnGPQo', 800, 800],
  ['zapatilla-mtb-pedal-plano', 'U9gzZfo6QGM', 800, 800],
  ['zapatilla-mtb-plana-gris', '-44CwlhKgHw', 800, 800],
]

// Recorta una foto al tamaño pedido buscando la zona con más interés (strategy.attention)
const recortar = (id, ancho, alto) =>
  sharp(`${ORIGEN}/${id}.jpg`).resize(ancho, alto, { fit: 'cover', position: sharp.strategy.attention })

fs.mkdirSync(DESTINO, { recursive: true })

for (const [nombre, id, ancho, alto] of imagenes) {
  let imagen
  if (Array.isArray(id)) {
    // Montaje de dos fotos, una al lado de la otra (comparativas)
    const mitad = Math.floor(ancho / 2)
    const [izquierda, derecha] = await Promise.all(id.map((foto) => recortar(foto, mitad, alto).toBuffer()))
    imagen = sharp({ create: { width: ancho, height: alto, channels: 3, background: '#111111' } })
      .composite([{ input: izquierda, left: 0, top: 0 }, { input: derecha, left: mitad, top: 0 }])
  } else {
    imagen = recortar(id, ancho, alto)
  }
  const info = await imagen.webp({ quality: CALIDAD }).toFile(`${DESTINO}/${nombre}.webp`)
  console.log(`${nombre}.webp  ${ancho}x${alto}  ${Math.round(info.size / 1024)} KB`)
}

// Miniaturas de 160x160 para la tabla del comparador de la home (pesan ~5 KB cada una)
for (const [nombre, , ancho, alto] of imagenes) {
  if (ancho !== 800 || alto !== 800) continue
  await sharp(`${DESTINO}/${nombre}.webp`).resize(160, 160).webp({ quality: 70 }).toFile(`${DESTINO}/${nombre}-mini.webp`)
}
console.log('Miniaturas del comparador creadas')
