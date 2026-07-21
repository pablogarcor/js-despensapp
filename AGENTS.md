# AGENTS.md

Guia local para agentes que trabajen en DespensApp. Este archivo aplica a todo
el repositorio; no hay guias anidadas. `AGENTS.md` esta ignorado por git.

## Fuentes de verdad

- Lee `README.md` antes de cambiar comportamiento de producto, modelo de datos,
  reglas de integridad, PWA o despliegue.
- Usa `docs/engineering/repository-map.md` para orientarte en estructura, flujos
  runtime, persistencia, tests y areas generadas.
- No dupliques aqui reglas de negocio largas; mantenlas en documentacion de
  producto/dominio. Actualmente viven en `README.md`.

## Mapa del repositorio

- `.github/workflows/deploy-pages.yml` - CI/CD de GitHub Pages con `npm ci`,
  `npm test`, `npm run build` y despliegue de `dist/`.
- `public/` - manifest, fallback offline, service worker, iconos PWA generados
  y SVGs de interfaz.
- `scripts/generate-pwa-icons.js` - genera PNGs PWA desde
  `public/icons/despensapp-icon.svg` sin dependencias externas.
- `src/domain/` - logica pura, tipos JSDoc, planificacion y backups. No debe
  depender de DOM ni IndexedDB.
- `src/services/pantryService.js` y `src/services/pantryService/` - fachada y
  modulos que concentran reglas de negocio e integridad.
- `src/storage/` - adaptadores de IndexedDB, memoria para tests, datos demo y
  pequenos flags de UI en `localStorage`.
- `src/ui/` - controlador SPA, eventos, renders y helpers de escaping/formato.
- `src/styles.css` y `src/styles/` - entrada CSS y capas visuales mobile first.
- `src/pwa/` y `public/sw.js` - registro PWA y estrategias de cache offline.
- `tests/` - tests `node:test` con `MemoryDatabase`.

## Comandos

Ejecuta todos desde la raiz del repositorio.

- Instalar dependencias locales: `npm install`.
- Instalar como CI: `npm ci`.
- Desarrollo: `npm run dev`.
- Tests: `npm test`.
- Build de produccion: `npm run build`.
- Preview del build: `npm run preview`.
- Regenerar iconos PWA: `npm run pwa:icons`.
- Auditoria tras cambios de dependencias: `npm audit --audit-level=low`.

No hay scripts configurados de lint, typecheck, migraciones externas ni
`build:github-pages`.

## Reglas de cambio

- Mantener JavaScript nativo con Vite. No introducir frameworks de UI, routers,
  stores globales ni librerias de componentes sin necesidad documentada.
- Evitar dependencias nuevas. Si una dependencia es necesaria, debe estar
  justificada en `README.md` y requiere `npm audit --audit-level=low`.
- La UI no debe escribir datos saltandose `PantryService`; las validaciones de
  negocio pertenecen al servicio o a `src/domain/`.
- Todo texto procedente del usuario que acabe en `innerHTML` debe pasar por los
  helpers de escaping de `src/ui/renderUtils.js`.
- No sustituir IndexedDB por `localStorage` para datos principales. Si cambia el
  esquema, incrementa `DB_VERSION` en `src/storage/indexedDbClient.js`, anade la
  migracion en `onupgradeneeded` y actualiza `README.md`.
- Si cambia el contrato de backups, actualiza constantes/validadores bajo
  `src/domain/backup/`, tipos JSDoc y documentacion.
- Mantener PWA nativa sin Workbox ni `vite-plugin-pwa` salvo decision
  documentada. Al cambiar rutas/nombres de assets PWA, revisar `index.html`,
  `public/manifest.webmanifest`, `public/sw.js`, `src/pwa/` y `README.md`.
- Si cambia el diseno del icono base, ejecuta `npm run pwa:icons` y revisa al
  menos `public/icons/icon-192.png`.
- Mantener UI mobile first, utilitaria y ligera. Evita decoracion pesada y
  paletas de un solo tono.
- Mantener JSDoc en funciones, clases y tipos exportados; documentar helpers
  internos cuando no sean triviales.
- No mezclar refactors grandes con cambios funcionales pequenos.

## Areas generadas o protegidas

- No editar `node_modules/`, `dist/` ni `coverage/`.
- `public/icons/icon-180.png`, `icon-192.png`, `icon-512.png` y
  `maskable-icon-512.png` se generan desde `public/icons/despensapp-icon.svg`.
- `.env` y `.env.*` estan ignorados; no incluir secretos ni credenciales.
- `.idea/`, `.agents/` y `stich/` son locales/ignorados; no tratarlos como parte
  del entregable salvo peticion explicita.

## Tests y verificacion

- Los tests viven en `tests/*.test.js` y usan `node:test`; fixtures en
  `tests/helpers/`.
- Todo cambio de comportamiento necesita tests enfocados; todo bug fix necesita
  una prueba de regresion.
- Antes de cerrar un cambio funcional, ejecuta `npm test` y `npm run build`.
- Ejecuta `npm run pwa:icons` cuando cambien iconos/manifest PWA, y
  `npm audit --audit-level=low` cuando cambien dependencias.
- No debilites tests para hacer pasar un cambio. Reporta checks no ejecutados y
  riesgos residuales.

## Definicion de terminado

- Cambios acotados al area afectada y coherentes con los patrones existentes.
- Documentacion actualizada si cambian arquitectura, scripts, modelo de datos,
  reglas de negocio, flujo de uso, PWA o dependencias.
- Migraciones, validadores, tipos JSDoc y assets generados actualizados cuando
  corresponda.
- Evidencia final de los comandos ejecutados y su resultado.
