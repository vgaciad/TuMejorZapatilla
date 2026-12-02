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
  // AF1 vs Stan Smith: montaje con las fotos oficiales de producto (ver «packshots» más abajo)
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

// ---------- Fotos oficiales de producto (packshots de la marca) ----------
// Originales en imagenes-originales/producto/. © de cada marca; ver README.
const PRODUCTO = `${ORIGEN}/producto`
const packshots = [
  ['nike-air-force-1-07-blanca', 'af1.png', 'entera'],
  ['adidas-samba-og-blanca-negra', 'samba.jpg'],
  ['new-balance-550-blanca-verde', 'nb550.jpg'],
  ['veja-campo-blanca-negra', 'veja.jpg'],
  ['adidas-stan-smith-blanca-verde', 'stan.jpg'],
  ['converse-chuck-70-hi-negra', 'chuck-a.jpg'],
  ['vans-old-skool-negra', 'vans-classic.jpg'],
  ['brooks-ghost-18', 'ghost-b.jpg'],
  ['asics-gel-cumulus-28', 'cumulus-020.jpg'],
  ['nike-pegasus-42', 'pegasus.png', 'entera'],
  ['new-balance-880v15', 'nb880.jpg'],
  ['hoka-clifton-10', 'clifton-BWHT.png'],
  ['saucony-ride-19', 'ride-100.jpg'],
  ['salomon-speedcross-6', 'speedcross.png'],
  ['hoka-speedgoat-6', 'speedgoat.png'],
  ['brooks-cascadia-19', 'cascadia-a.jpg'],
  ['specialized-torch-2', 'torch.webp'],
  ['shimano-rc3', 'rc3.jpg'],
  ['shimano-xc3', 'xc3.jpg'],
  ['five-ten-freerider', 'freerider.jpg'],
  ['five-ten-trailcross-lt', 'trailcross.jpg'],
]

// Color medio de las 4 esquinas: es el fondo del estudio de la marca
async function colorFondo(buffer) {
  const { data, info } = await sharp(buffer).raw().toBuffer({ resolveWithObject: true })
  const px = (x, y) => { const i = (y * info.width + x) * info.channels; return [data[i], data[i + 1], data[i + 2]] }
  const esquinas = [px(2, 2), px(info.width - 3, 2), px(2, info.height - 3), px(info.width - 3, info.height - 3)]
  const [r, g, b] = [0, 1, 2].map((c) => Math.round(esquinas.reduce((t, e) => t + e[c], 0) / 4))
  return { r, g, b }
}

// Las fotos de Nike ya son cuadradas y con fondo degradado: se usan enteras ('entera')
// Quita el margen del fondo y centra la zapatilla en un lienzo del tamaño pedido,
// rellenando con el mismo color de fondo para que no se note el corte
async function encuadrar(archivo, ancho, alto, ocupa = 0.86, modo) {
  const base = await sharp(`${PRODUCTO}/${archivo}`).flatten({ background: '#ffffff' }).toBuffer()
  if (modo === 'entera') return sharp(base).resize(ancho, alto, { fit: 'cover' })
  const fondo = await colorFondo(base)
  const recorte = await sharp(base).trim({ background: fondo, threshold: 18 }).toBuffer()
  const pieza = await sharp(recorte)
    .resize(Math.round(ancho * ocupa), Math.round(alto * ocupa), { fit: 'inside' })
    .toBuffer({ resolveWithObject: true })
  return sharp({ create: { width: ancho, height: alto, channels: 3, background: fondo } })
    .composite([{ input: pieza.data, left: Math.round((ancho - pieza.info.width) / 2), top: Math.round((alto - pieza.info.height) / 2) }])
}

for (const [nombre, archivo, modo] of packshots) {
  const cuadrada = await (await encuadrar(archivo, 800, 800, 0.86, modo)).webp({ quality: 82 }).toBuffer()
  fs.writeFileSync(`${DESTINO}/${nombre}.webp`, cuadrada)
  // Miniatura de 160x160 para el comparador de la home (~4 KB)
  await sharp(cuadrada).resize(160, 160).webp({ quality: 72 }).toFile(`${DESTINO}/${nombre}-mini.webp`)
  console.log(`${nombre}.webp  800x800  ${Math.round(cuadrada.length / 1024)} KB (+ mini)`)
}

// Cabecera de la comparativa: AF1 y Stan Smith, una al lado de la otra
const mitades = await Promise.all([['af1.png', 'entera'], ['stan.jpg']].map(async ([a, modo]) => (await encuadrar(a, 800, 800, 0.8, modo)).png().toBuffer()))
await sharp({ create: { width: 1600, height: 800, channels: 3, background: '#ffffff' } })
  .composite([{ input: mitades[0], left: 0, top: 0 }, { input: mitades[1], left: 800, top: 0 }])
  .webp({ quality: CALIDAD })
  .toFile(`${DESTINO}/air-force-1-vs-stan-smith.webp`)
console.log('air-force-1-vs-stan-smith.webp  1600x800')
