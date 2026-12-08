# INFORME DE CIERRE — IMPLEMENTACIÓN CONTROLADA DE LA SEMANA 1

**Proyecto:** Razón y Asombro (`https://razonyasombro.com/`)  
**Repositorio:** `andrescarrizo1/sitio-catolico`  
**Rama de trabajo:** `seo/reactivacion-semana-1` (creada desde `main` en `8ae04f2`)  
**Estado de publicación:** **NO fusionada a `main` ni desplegada a producción** (a la espera de revisión y autorización).  
**Fecha:** 8 de diciembre de 2026  

---

## 1. COMMITS REALIZADOS POR BLOQUE Y ESTADO DE LA RAMA

| Bloque | Commit | Descripción |
| :---: | :---: | :--- |
| Base | `5e2ccf9` | `docs(seo): registrar auditoria integral de reactivacion diciembre 2026` |
| Prioridad 1 | `d481050` | `feat(seo): mejorar enlazado interno contextual en milagros, evangelio, salmos y hubs` |
| Prioridad 2 | `12557f8` | `feat(rosario): optimizar H2 de misterios, guia estatica de 20 misterios y parametro ?misterio=` |
| Prioridad 3 | `249b239` | `fix(en): corregir alternateUrl, imagen OG, rigor doctrinal y visor interactivo en divine-mercy-chaplet` |
| Prioridad 4 | `0de09c5` | `fix(seo,editorial): eliminar JSON-LD duplicado en home y corregir fuentes WAXS 2022, Lanciano, Acutis, Guadalupe y Faustina` |
| Prioridad 5 | `696babd` | `fix(pwa): cachear bundles _astro y fuentes en sw-rosario.js v2.0.0 y agregar iconos PNG 192/512` |
| Prioridad 5 (refuerzo) | `57c58ed` | `fix(pwa): precachear chunks JS transitivos de Preact en sw-rosario.js` |

---

## 2. ARCHIVOS MODIFICADOS Y CREADOS

### Modificados (22)
- **Enlazado interno y precisión editorial (MDX/Astro):**
  - `src/content/santos/carlo-acutis.mdx`
  - `src/content/santos/faustina-kowalska.mdx`
  - `src/content/milagros/lanciano.mdx`
  - `src/content/milagros/buenos-aires.mdx`
  - `src/content/milagros/sokolka.mdx`
  - `src/content/milagros/legnica.mdx`
  - `src/content/ciencia-fe/virgen-de-guadalupe-tilma.mdx`
  - `src/content/jesus/sermon-de-la-montana-bienaventuranzas.mdx`
  - `src/content/jesus/el-buen-samaritano.mdx`
  - `src/content/jesus/parabola-del-hijo-prodigo.mdx`
  - `src/pages/biblia/[tema].astro`
  - `src/pages/oracion/index.astro`
  - `src/pages/consuelo/index.astro`
- **Cluster del Rosario y parámetro URL:**
  - `src/pages/rosario/misterios-gozosos.astro`
  - `src/pages/rosario/misterios-luminosos.astro`
  - `src/pages/rosario/misterios-dolorosos.astro`
  - `src/pages/rosario/misterios-gloriosos.astro`
  - `src/pages/rosario/misterios-de-hoy.astro`
  - `src/pages/rosario/coronilla-divina-misericordia.astro`
  - `src/components/rosario/RosaryApp.tsx`
- **Sección inglesa y Home:**
  - `src/pages/en/divine-mercy-chaplet.astro`
  - `src/pages/index.astro`
- **PWA / Offline:**
  - `public/sw-rosario.js`
  - `public/manifest.json`

### Creados (4)
- `public/icons/icon-192.png` (generado desde `public/favicon.svg` con `sharp`, identidad `#0B132B` + `#DFBA73`)
- `public/icons/icon-512.png` (ídem 512×512)
- `docs/AUDITORIA_REACTIVACION_DICIEMBRE_2026.md`
- `docs/IMPLEMENTACION_REACTIVACION_SEMANA_1.md`

---

## 3. FUNCIONALIDADES CORREGIDAS Y MEJORAS SEO IMPLEMENTADAS

1. **Enlazado interno contextual natural:** Eliminado el aislamiento de `lanciano`, `legnica`, `bienaventuranzas`, `salmo-91`, `salmo-23`, `esperanza-ante-el-sufrimiento` y `carlo-acutis` mediante enlaces contextuales dentro de la prosa y bloques de lectura relacionada sin crear páginas artificiales.
2. **Estructura semántica `<h2>` en los 20 Misterios del Rosario:** Los 5 encabezados `<h2>` de cada categoría ahora incluyen expresamente la forma exacta que buscan los usuarios (ej. `Primer Misterio Doloroso: La Oración y Agonía de Jesús en el Huerto de Getsemaní`, `Cuarto Misterio Doloroso: Jesús con la Cruz a Cuestas...`) conservando íntegras las meditaciones existentes.
3. **Contenido estático rastreable en `/rosario/misterios-de-hoy/`:** Corregido un `<main>` anidado inválido (`<main>` → `<div>`) e incorporado un bloque HTML semántico con los 4 ciclos, los 20 misterios con anclas directas (`#primer-misterio`...`#quinto-misterio`), días correspondientes y accesos directos al visor. El contenido estático rastreable pasó de **477 a 1.430 palabras**.
4. **Parámetro URL `/rosario/?misterio=` en `RosaryApp.tsx`:** Implementada lectura de `?misterio=gozosos|luminosos|dolorosos|gloriosos` (y `?prayer=coronilla|rosario`) en montaje inicial (`useEffect` dedicado `[]`), manteniendo compatibilidad con `localStorage` y navegación manual posterior. Añadidos botones directos desde las 4 páginas de misterios y `misterios-de-hoy`.
5. **Corrección integral de `/en/divine-mercy-chaplet/`:**
   - `alternateUrl` corregido de `/santos/faustina-kowalska/` → `/rosario/coronilla-divina-misericordia/` (alineado 100% con `hreflang="es"`).
   - Imagen OG/Schema actualizada de `/og-default.jpg` → `/images/jesus-misericordioso-kazimirowski.jpg`.
   - Reutilizado `RosaryApp` (`client:idle initialLang="en" initialPrayerType="coronilla"`) directamente en la página sin duplicar código ni dependencias.
   - Matizada con rigor doctrinal la referencia a las "14 promesas" (explicando que son recopilaciones devocionales de pasajes del *Diario* de Santa Faustina, revelación privada aprobada, cf. CEC §67, y no una lista numerada dictada literalmente por Cristo).
6. **Datos estructurados limpios en Home (`/`):** Eliminado el bloque JSON-LD duplicado de `index.astro`; ahora `/` emite una única entidad coherente `schemas=[Organization,WebSite]` desde `BaseLayout.astro`.

---

## 4. COMPARACIÓN DEL ENLAZADO INTERNO ANTES / DESPUÉS

Medido sobre el HTML compilado en `dist/` (enlaces entrantes dentro de `<main>`, excluyendo navegación global/footer):

| URL Prioritaria | `mainIn` Antes | `mainIn` Después | Variación | `totalIn` Después |
| :--- | :---: | :---: | :---: | :---: |
| `/milagros-eucaristicos/lanciano/` | 1 | **5** | +400% | 5 |
| `/milagros-eucaristicos/legnica/` | 1 | **5** | +400% | 5 |
| `/milagros-eucaristicos/buenos-aires/` | 2 | **6** | +200% | 6 |
| `/milagros-eucaristicos/sokolka/` | 2 | **6** | +200% | 6 |
| `/jesus/sermon-de-la-montana-bienaventuranzas/` | 1 | **6** | +500% | 6 |
| `/biblia/salmo-91-oracion-de-proteccion/` | 1 | **5** | +400% | 5 |
| `/biblia/salmo-23-el-senor-es-mi-pastor/` | 1 | **6** | +500% | 6 |
| `/rosario/misterios-de-hoy/` | 3 | **8** | +167% | 48 |
| `/santos/carlo-acutis/` | 2 | **4** | +100% | 4 |
| `/ciencia-y-fe/sabana-santa-de-turin/` | 3 | **6** | +100% | 6 |
| `/divina-misericordia/` | 4 | **7** | +75% | 48 |

---

## 5. RESULTADOS DE LAS PRUEBAS

### Validaciones automatizadas (todas ejecutadas tras cada bloque y al cierre)
- `npm run build`: **PASS** — 55 páginas compiladas en ~3,8 s, 0 errores en `astro check`, Pagefind indexó 55 páginas (6.943 palabras).
- `npm run check`: **PASS** — 25 imágenes validadas en `LICENCIAS.md`, **0 enlaces internos rotos** en 55 páginas HTML.
- `npx tsc --noEmit`: **PASS** — 0 errores de TypeScript.
- `node scripts/ci-verify-seo.mjs`: **PASS** — 52 URLs en `sitemap-0.xml` (sin alteraciones de URLs), `hreflang` 100% recíproco, 0 `noindex` en sitemap, todos los `og:image` y Schema images presentes físicamente en `dist/`.
- Auditoría JSON-LD en `dist/index.html`: `schemas=[Organization,WebSite]` (duplicación eliminada).

### Pruebas interactivas en navegador real (`astro preview` en `http://127.0.0.1:4322`)
- **Desktop y móvil (390×844) en `/rosario/?misterio=dolorosos|gozosos|luminosos|gloriosos`:** **PASS** — los 4 parámetros preseleccionan exactamente su tarjeta y botón de inicio; en móvil 390×844 el Rosario inicia y avanza cuentas con 0 desbordamiento horizontal y 0 errores de consola.
- **`/en/divine-mercy-chaplet/`:** **PASS** — el botón ES del header apunta a `/rosario/coronilla-divina-misericordia/`; la Coronilla interactiva hidrata y avanza en inglés (`Chaplet of the Divine Mercy`, `Start the Divine Mercy Chaplet →`).
- **Consola y red:** **0 errores de consola JS** y **0 peticiones fallidas** (`>=400` o canceladas).

---

## 6. ESTADO DEL FUNCIONAMIENTO OFFLINE (PWA)

### Mejoras implementadas en `public/sw-rosario.js` (`v2.0.0`) y `public/manifest.json`
- Versionado explícito (`rosario-pages-v2.0.0`, `rosario-assets-v2.0.0`) con purga automática de cachés obsoletas en `activate`.
- Precacheo en `install` de las **8 rutas del Rosario y Coronilla**, **4 fuentes `.woff2`**, **iconos PNG 192/512 + SVG + manifest**, y descubrimiento automático de los bundles `/_astro/*.js`, `/_astro/*.css` y sus **chunks transitivos de Preact** (`hooks.module.*.js`, `preact.module.*.js`, `jsxRuntime.module.*.js`).
- Estrategia dual: **Cache-First** para assets inmutables hasheados (`/_astro/*`, `/fonts/*`, `/icons/*`) y **Network-First con fallback a caché ignorando query strings** (`ignoreSearch: true`) para páginas HTML `/rosario/*` (permitiendo que `/rosario/?misterio=dolorosos` resuelva offline desde `/rosario/`).
- Exclusión estricta de `/api/*`, peticiones no-GET y orígenes externos.

### Verificación honesta del modo offline
- **Verificado:** Sintaxis, HTTP 200 de `/sw-rosario.js`, `/manifest.json`, `/icons/icon-192.png` y `/icons/icon-512.png`, extracción exacta de todos los bundles en `dist/rosario/index.html` (`Missing bundles: []`) y detección de los 3 chunks transitivos de Preact.
- **No verificado en runtime por limitación del entorno:** El navegador de pruebas sandboxed no permite `page.evaluate` ni alternar `setOffline(true)`, y además `RosaryApp.tsx` desactiva deliberadamente el registro del SW en `localhost`/`127.0.0.1`. **Por rigor, no se da por certificado el 100% offline hasta validarlo en producción/preview HTTPS** con Chrome DevTools → Application → Service Workers → marcar *Offline* → recargar `/rosario/?misterio=dolorosos`.

---

## 7. CORRECCIONES EDITORIALES Y FUENTES CONSULTADAS

1. **Home (`src/pages/index.astro`, línea 22):** Corregido `WAXS 2024` → `WAXS 2022` conforme al estudio original de Liberato De Caro et al. en *Heritage*, vol. 5, n. 2 (2022), pp. 860–870.
2. **Lanciano (`src/content/milagros/lanciano.mdx`, línea 26):** Eliminado el enlace erróneo `https://www.temesdavui.org` atribuido a Odoardo Linoli (1971); conservada intacta la referencia bibliográfica primaria (*Quaderni Sclavo di Diagnostica Clinica e di Laboratorio*, vol. 7, n. 3, 1971, pp. 661–674).
3. **San Carlo Acutis (`src/content/santos/carlo-acutis.mdx`, línea 22):** Verificada mediante búsqueda sobre `vatican.va` la fecha efectiva de canonización: **7 de septiembre de 2025**, presidida por el **Papa León XIV** en la Plaza de San Pedro (tras postergarse la fecha inicial de abril de 2025).
4. **Virgen de Guadalupe (`src/content/ciencia-fe/virgen-de-guadalupe-tilma.mdx`, línea 53):** Clarificado que el plazo de *"20 a 30 años"* de degradación del ayate es una estimación tradicional de la literatura histórica guadalupana y no un ensayo botánico de laboratorio con control secular.
5. **Santa Faustina (`src/content/santos/faustina-kowalska.mdx`, líneas 3 y 61–62; `coronilla-divina-misericordia.astro`, línea 256):** Distinguido con precisión entre el hecho histórico documentado (cuadro pintado por Kazimirowski en Vilna en 1934 bajo supervisión presencial de Faustina) y la comparación visual con la Sábana Santa (investigación divulgativa/documental sin peritaje forense biométrico con revisión por pares).

---

## 8. PROBLEMAS QUE NO PUDIERON RESOLVERSE EN ESTA FASE Y RIESGOS RESIDUALES

1. **Prueba real en modo avión / DevTools Offline de `sw-rosario.js`:** Pendiente de comprobación directa tras desplegar a HTTPS (ver sección 6).
2. **Etiquetas menores en español dentro del visor SVG cuando el idioma es inglés:** En `/en/divine-mercy-chaplet/`, la leyenda inferior del diagrama SVG (`Rosario Interactivo`, `Toca cualquier cuenta`, `Padre Nuestro`, `Ave María`, `Cuenta Actual`) y el botón `🖨️ Imprimir / PDF` permanecen en español en `RosaryVisualizer.tsx` / `RosaryApp.tsx`. Recomendado internacionalizar en Semana 2.
3. **Pendientes ya planificados para Semana 2 (fuera de alcance de Semana 1):**
   - Imágenes pesadas en `dist/_astro/` (`buenos-aires` 3,5 MB, `sabana-santa` 1,07 MB, `guadalupe` 939 KB).
   - Saltos de encabezados `H1→H3` / `H2→H4` en `FactLayout.astro` y hubs.
   - Enriquecimiento de hubs thin content (`/padre-pio/`, `/virgen-de-fatima/`, `/milagros-eucaristicos/`) y Schema `Article` + títulos ampliados en Salmo 91 y Salmo 23.
   - Evitar doble conteo del evento `scroll` al 90% en `GoogleAnalytics.astro`.

---

## 9. TAREAS MANUALES PENDIENTES EN CLOUDFLARE Y GSC

### A. Crear registro DNS `www` en Cloudflare (Prioridad inmediata)
1. Ingresar a [Cloudflare Dashboard](https://dash.cloudflare.com/) → seleccionar zona `razonyasombro.com` → **DNS** → **Records**.
2. Pulsar **Add record**:
   - **Type:** `CNAME`
   - **Name:** `www`
   - **Target:** `razonyasombro.com`
   - **Proxy status:** **Proxied (nube naranja activada)**
   - **TTL:** `Auto`
3. Guardar y comprobar con `curl -I https://www.razonyasombro.com/` que devuelve `HTTP 301` hacia `https://razonyasombro.com/`.

### B. Evaluación prudente de HSTS (NO activar `preload` todavía)
Antes de habilitar HSTS en Cloudflare (**SSL/TLS → Edge Certificates → HTTP Strict Transport Security**):
- **Condición previa obligatoria:** Confirmar primero que `www.razonyasombro.com` resuelve y redirige por HTTPS, y verificar en Cloudflare DNS que **no exista ningún subdominio** (ej. correo web, pruebas, staging) que dependa de HTTP sin certificado TLS válido.
- **Configuración segura recomendada (si todos los subdominios soportan HTTPS):**
  - `Enable HSTS`: Activado.
  - `Max-Age`: comenzar de forma gradual con **1 mes (`2592000`)** o **6 meses (`15552000`)** antes de pasar a 1 año.
  - `Apply HSTS policy to subdomains (includeSubDomains)`: **DESACTIVADO** inicialmente hasta auditar todos los subdominios.
  - `Preload`: **DESACTIVADO** (es prácticamente irreversible y puede bloquear subdominios no HTTPS durante meses).
  - `No-Sniff Header`: Activado (`X-Content-Type-Options: nosniff`).

### C. Google Search Console y Windsor.ai
- Revisar en la interfaz de GSC los **2 motivos de exclusión** de las 41 páginas no indexadas.
- Conectar la propiedad de dominio `sc-domain:razonyasombro.com` y GA4 (`G-H1RZ545XS3`) en Windsor.ai con desglose `query` + `page` en ventanas de 28 y 90 días.
