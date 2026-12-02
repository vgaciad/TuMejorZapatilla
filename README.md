# TúMejorZapatilla

Web de comparativas, guías de compra y ofertas de zapatillas. **Proyecto SEO · Fase II** del módulo de Posicionamiento y Optimización Web (1.º DAM · IES Barajas · curso 2026/2027). Es el ejemplo resuelto del profesor (Grupo 00).

- **Nicho:** zapatillas urbanas (sneakers), con secciones de running, trail y ciclismo, para el público español de 18 a 40 años.
- **Monetización prevista:** afiliación (tiendas oficiales) en las páginas comerciales y transaccionales; publicidad display en las guías.
- **Dominio previsto:** https://tumejorzapatilla.vercel.app
- **Integrantes:** Ana, Bruno, Carla y David (alumnado ficticio del ejemplo).
- **Stack:** Node.js + Vite 8 (plantilla vanilla) + Tailwind CSS 4 (`@tailwindcss/vite`). HTML5 semántico: todo el contenido está en el HTML.

## Comandos

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run build      # compila en dist/ (debe terminar sin errores)
npm run preview    # sirve dist/ (http://localhost:4173): revisa las 18 páginas y /sitemap.xml
npm run imagenes   # regenera public/img/ desde imagenes-originales/ (carpeta no versionada)
```

## Árbol de carpetas

```
TuMejorZapatilla/
├── index.html                                                    → /
├── zapatillas-urbanas/
│   ├── index.html                                                → /zapatillas-urbanas/
│   ├── mejores-zapatillas-urbanas/index.html                     → /zapatillas-urbanas/mejores-zapatillas-urbanas/
│   ├── zapatillas-blancas/index.html                             → /zapatillas-urbanas/zapatillas-blancas/
│   └── air-force-1-vs-stan-smith/index.html                      → /zapatillas-urbanas/air-force-1-vs-stan-smith/
├── zapatillas-running/
│   ├── index.html                                                → /zapatillas-running/
│   └── mejores-zapatillas-running-principiantes/index.html       → /zapatillas-running/mejores-zapatillas-running-principiantes/
├── zapatillas-trail/index.html                                   → /zapatillas-trail/
├── zapatillas-ciclismo/
│   ├── index.html                                                → /zapatillas-ciclismo/
│   └── zapatillas-mtb/index.html                                 → /zapatillas-ciclismo/zapatillas-mtb/
├── ofertas/index.html                                            → /ofertas/
├── guias/
│   ├── index.html                                                → /guias/
│   ├── como-elegir-talla-zapatillas/index.html                   → /guias/como-elegir-talla-zapatillas/
│   ├── como-limpiar-zapatillas-blancas/index.html                → /guias/como-limpiar-zapatillas-blancas/
│   └── diferencias-zapatillas-running-trail/index.html           → /guias/diferencias-zapatillas-running-trail/
├── aviso-legal/index.html                                        → /aviso-legal/            (noindex)
├── politica-de-privacidad/index.html                             → /politica-de-privacidad/ (noindex)
├── politica-de-cookies/index.html                                → /politica-de-cookies/    (noindex)
├── public/
│   ├── img/              imágenes WebP con nombre descriptivo (+ miniaturas -mini para el comparador)
│   ├── favicon.svg
│   └── sitemap.xml       15 URLs indexables (Entregable 2)
├── src/
│   ├── style.css         Tailwind + fuentes + componentes (botones, tarjetas, tablas, FAQ, migas)
│   ├── menu.js           abre/cierra el menú en móvil
│   └── comparador.js     filtra y ordena la tabla del comparador de la home
├── scripts/
│   └── optimizar-imagenes.mjs   recorta y convierte las fotos a WebP con sharp
├── vite.config.js        plugin de Tailwind y las 18 páginas en build.rolldownOptions.input
├── package.json
└── .gitignore            node_modules, dist, imagenes-originales
```

## Responsable de cada página (pestaña 03_Mapa_Keywords)

| URL | Keyword principal | Intención | Responsable |
|---|---|---|---|
| `/` | comparador de zapatillas | Comercial | Ana |
| `/zapatillas-urbanas/` | zapatillas urbanas | Transaccional | Ana |
| `/zapatillas-urbanas/mejores-zapatillas-urbanas/` | mejores zapatillas urbanas | Comercial | Ana |
| `/zapatillas-urbanas/zapatillas-blancas/` | zapatillas blancas | Transaccional | Bruno |
| `/zapatillas-urbanas/air-force-1-vs-stan-smith/` | air force 1 vs stan smith | Comercial | Bruno |
| `/zapatillas-running/` | zapatillas running | Transaccional | Bruno |
| `/zapatillas-running/mejores-zapatillas-running-principiantes/` | mejores zapatillas running para principiantes | Comercial | Bruno |
| `/zapatillas-trail/` | zapatillas trail running | Transaccional | Carla |
| `/zapatillas-ciclismo/` | zapatillas ciclismo | Transaccional | Carla |
| `/zapatillas-ciclismo/zapatillas-mtb/` | zapatillas mtb | Transaccional | Carla |
| `/ofertas/` | ofertas zapatillas | Transaccional | David |
| `/guias/` | cómo elegir zapatillas | Informacional | David |
| `/guias/como-elegir-talla-zapatillas/` | cómo saber mi talla de zapatillas | Informacional | David |
| `/guias/como-limpiar-zapatillas-blancas/` | cómo limpiar zapatillas blancas | Informacional | Carla |
| `/guias/diferencias-zapatillas-running-trail/` | diferencia entre zapatillas de running y trail | Informacional | David |
| `/aviso-legal/` | — | Navegacional | Ana |
| `/politica-de-privacidad/` | — | Navegacional | Ana |
| `/politica-de-cookies/` | — | Navegacional | Ana |

## Decisiones SEO comunes a todas las páginas

- Un único `<h1>` con la keyword principal y `<h2>`/`<h3>` sin saltos de nivel.
- `<title>` (keyword al principio, marca al final si cabe en 60 caracteres) y metadescripción únicos.
- Estructura semántica: `<header>` + `<nav aria-label="Principal">`, `<main>`, `<article>`/`<section>`, `<footer>`.
- Migas de pan (`<nav aria-label="Migas de pan">` + `<ol>`) en todas las páginas interiores.
- Enlazado interno por silos: cada página enlaza a su página padre y a las de su mismo silo con anchors descriptivos.
- Enlaces a tiendas con `rel="sponsored nofollow noopener"` (afiliación).
- Imágenes WebP con `alt`, `width` y `height`; `fetchpriority="high"` en la imagen principal y `loading="lazy"` en el resto.
- Legales con `<meta name="robots" content="noindex, follow">` y fuera del sitemap.
- Fuera de alcance (Fase III): Open Graph, JSON-LD, robots.txt y canonical.

## Datos

Precios, pesos, drops y ofertas son **orientativos y con fines educativos** (fichas oficiales aproximadas de cada marca; las ofertas son ejemplos).

## Créditos de las fotografías (Unsplash License)

| Archivo(s) | Autor |
|---|---|
| hero-pared-zapatillas-colores.webp | [Mick Haupt](https://unsplash.com/photos/a-display-of-shoes-on-a-wall-in-a-store-O8_sTTWaJ14) |
| categoria-zapatillas-urbanas.webp | [Ian Edokov](https://unsplash.com/photos/feet-in-white-sneakers-on-a-concrete-surface-outdoors-IJlnDTT1UDk) |
| categoria-zapatillas-running.webp | [Jakob Owens](https://unsplash.com/photos/person-running-on-tracking-field-j5kEQ1JLqZk) |
| categoria-zapatillas-trail.webp | [Leo_Visions](https://unsplash.com/photos/person-wearing-yellow-and-black-nike-athletic-shoes-a_Novfyg9Xs) |
| categoria-zapatillas-ciclismo.webp | [Christopher Smith](https://unsplash.com/photos/cyclists-shoe-clipped-onto-the-pedal-nhR48QMgRRU) |
| zapatillas-urbanas-cabecera.webp | [atelierbyvineeth ...](https://unsplash.com/photos/peoples-feet-in-jeans-and-sneakers-on-wet-pavement-yNSVOtXc8Qw) |
| estilo-urbanas-skate.webp | [Meatball Overexposure](https://unsplash.com/photos/person-wearing-black-and-white-vans-high-top-shoes-skateboarding-dii63f3gETw) |
| estilo-urbanas-retro-running.webp | [wilson montoya](https://unsplash.com/photos/person-in-white-adidas-sneakers-XqQwigfqje4) |
| estilo-urbanas-lona.webp | [Marija Zaric](https://unsplash.com/photos/pair-of-white-converse-sneakers-with-unlaced-eyelets-rwuJssLWqkk) |
| mejores-zapatillas-urbanas-2027.webp | [Mick Haupt](https://unsplash.com/photos/a-display-of-various-shoes-on-a-wall-joHasPcobwg) |
| zapatilla-urbana-piel-blanca-detalle.webp | [Heber Davis](https://unsplash.com/photos/a-close-up-of-a-white-tennis-shoe-on-a-red-surface-ikx-OFw-hVo) |
| zapatillas-blancas-piel-lona.webp | [Tuaans](https://unsplash.com/photos/two-pairs-of-sneakers-on-asphalt-ground-0eVzM8_Ru8I) |
| air-force-1-vs-stan-smith.webp | [Peter Albanese](https://unsplash.com/photos/a-pair-of-white-nike-air-force-sneakers-7fEgCk-1Hkw) |
| air-force-1-vs-stan-smith.webp, adidas-stan-smith.webp | [Mnz](https://unsplash.com/photos/pair-of-white-low-top-sneakers-BeClz11lyXY) |
| zapatillas-running-asfalto.webp | [sporlab](https://unsplash.com/photos/pair-of-blue-and-white-adidas-running-shoes-XiZ7pRvCzro) |
| zapatillas-running-principiantes.webp | [Miguel A Amutio](https://unsplash.com/photos/people-running-on-gray-asphalt-road-during-daytime-Y0woUmyxGrw) |
| zapatillas-trail-sendero-montana.webp | [Brian Erickson](https://unsplash.com/photos/man-running-on-edge-near-mountain-XFneC_rHR48) |
| zapatillas-ciclismo-carretera-calas.webp | [Ricardo IV Tamayo](https://unsplash.com/photos/a-close-up-of-a-person-on-a-bike-jMSo9_FTgTU) |
| zapatillas-mtb-pedal-barro.webp | [Ally Griffin](https://unsplash.com/photos/a-close-up-of-a-person-riding-a-bike-in-the-mud-G08lAVgXG4Y) |
| zapatillas-spinning-bicicletas.webp | [Amari Shutters](https://unsplash.com/photos/row-of-red-stationary-exercise-bikes-in-gym-9FBx4LwGpFc) |
| ofertas-cajas-zapatillas.webp | [Sarguninder Singh](https://unsplash.com/photos/colorful-shoe-boxes-stacked-high-on-shelves-dgQlc0Wiwx4) |
| guias-elegir-zapatillas.webp | [Toa Heftiba](https://unsplash.com/photos/pair-of-white-and-black-low-top-sneakers-near-black-skirt-on-brown-clothes-hanger-top-view-photography-KQ1n6HzSahY) |
| medir-pie-talla-zapatillas.webp | [Mark Owen Wilkinson Hughes](https://unsplash.com/photos/a-tape-measure-is-on-a-wooden-table-VdB1EHqEzX0) |
| limpiar-zapatillas-blancas-cepillo.webp | [Huy Le](https://unsplash.com/photos/a-person-with-a-pair-of-shoes-on-a-table-DqHhn-N2Nt0) |
| zapatillas-blancas-cepillo-limpiador.webp | [Ervan M Wirawan](https://unsplash.com/photos/a-pair-of-white-shoes-next-to-a-white-shoe-brush-Z0KXvonqYZc) |
| suela-zapatilla-running-vs-trail.webp | [Jordan Hou](https://unsplash.com/photos/underside-of-a-shoe-with-blue-sky-and-curved-structure-ozIjZd7ZZ9s) |
| suela-zapatilla-running-vs-trail.webp, zapatilla-trail-barro-suelo.webp | [Lucas van Oort](https://unsplash.com/photos/a-pair-of-dirty-shoes-sitting-on-top-of-a-dirt-field-26tHAncRbsU) |
| nike-air-force-1-blanca.webp | [Peter Albanese](https://unsplash.com/photos/a-pair-of-white-nike-air-force-sneakers-wFNTfYo9Vnc) |
| adidas-samba-og.webp | [Cris](https://unsplash.com/photos/a-white-and-black-adidas-sneakers-on-a-wooden-floor-fIflxqqzBQY) |
| new-balance-550.webp | [Ujjawal Gupta](https://unsplash.com/photos/a-pair-of-shoes-on-a-bed-goYYamcwi1Q) |
| veja-campo.webp | [SJ 📸](https://unsplash.com/photos/a-white-shoe-on-a-wooden-surface-puP3ZeqXvDM) |
| converse-chuck-70.webp | [Brian Hall](https://unsplash.com/photos/white-converse-all-star-high-top-sneakers-dOCjH4GNxj0) |
| vans-old-skool.webp | [Dima Solomin](https://unsplash.com/photos/a-pair-of-black-and-white-shoes-PPCxeroNsPA) |
| zapatilla-running-malla-rosa.webp | [Luísa Schetinger](https://unsplash.com/photos/close-up-photo-of-blue-and-pink-running-shoe-on-green-grass-Fd24fpdxJsQ) |
| asics-gel-cumulus.webp | [Jakob Owens](https://unsplash.com/photos/person-running-in-gray-asics-sneakers-A4579vLezz8) |
| nike-pegasus.webp | [Imani Bahati](https://unsplash.com/photos/unpaired-gray-nike-running-shoe-LxVxPA1LOVM) |
| corredor-zapatillas-ritmo.webp | [Felix yu](https://unsplash.com/photos/runners-legs-in-motion-on-a-track-9orpQvNujSM) |
| hoka-clifton.webp | [Chris Lynch](https://unsplash.com/photos/a-close-up-of-a-persons-feet-wearing-nike-shoes-gIUoWrD_bZ8) |
| saucony-ride.webp | [mostafa mahmoudi](https://unsplash.com/photos/a-pair-of-running-shoes-on-a-white-background-W_uDEmTq0po) |
| zapatillas-trail-embarradas.webp | [Zan Lazarevic](https://unsplash.com/photos/muddy-running-shoes-on-pavement-A2dnBl9LafE) |
| corredora-trail-sendero.webp | [Audrey Langlois](https://unsplash.com/photos/a-woman-running-up-a-hill-in-the-mountains-xtZc0f1wt4Y) |
| specialized-torch-carretera.webp | [Vlad Ionita](https://unsplash.com/photos/white-cycling-shoe-on-pavement-_8LfrlY9hdQ) |
| zapatilla-ciclismo-carretera-blanca.webp | [Evgeniy Bezkorovayniy](https://unsplash.com/photos/cyclist-with-tattoo-on-road-bike--JsLU0kIA04) |
| zapatilla-ciclismo-calas-pedal.webp | [Ashley de Lotz](https://unsplash.com/photos/person-in-white-nike-sneakers-riding-on-bicycle-eKTZxPnGPQo) |
| zapatilla-mtb-pedal-plano.webp | [Hans](https://unsplash.com/photos/a-close-up-of-a-person-riding-a-mountain-bike-U9gzZfo6QGM) |
| zapatilla-mtb-plana-gris.webp | [Njenga Jed](https://unsplash.com/photos/grey-shoe--44CwlhKgHw) |
