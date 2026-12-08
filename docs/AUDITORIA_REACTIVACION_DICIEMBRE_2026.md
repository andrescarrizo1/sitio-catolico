# AUDITORÍA INTEGRAL DE REACTIVACIÓN SEO, TÉCNICA Y EDITORIAL — DICIEMBRE 2026

**Proyecto:** Razón y Asombro (`https://razonyasombro.com/`)  
**Repositorio:** `andrescarrizo1/sitio-catolico`  
**Rama inspeccionada:** `main` (commit `8ae04f2`, sincronizada con `origin/main`, working tree limpio)  
**Fecha de auditoría:** 8 de diciembre de 2026  
**Alcance:** Diagnóstico de solo lectura (sin modificaciones a código, rutas ni configuraciones de producción).  

---

## 1. ESTADO REAL DEL REPOSITORIO Y DE LA WEB PUBLICADA

### 1.1. Estado de Git y Sincronización
- **Rama activa:** `main`
- **Último commit en local y remoto (`origin/main`):** `8ae04f2` (*"feat(cluster): consolidar ecosistema editorial de la Divina Misericordia"*, 16/11/2026).
- **Working tree:** Limpio (`nothing to commit`). No hay trabajo local sin publicar ni divergencias entre local y producción.
- **Ramas históricas aún presentes en local/remoto:** `fix/fase-4-coherencia`, `seo/fase-0-auditoria`, `seo/fase-1-tecnico`, `seo/fase-1b-correcciones`, `seo/fase-2-estructura` (ya integradas en `main`; limpieza opcional de bajo impacto).

### 1.2. Estado de la Web Publicada (`https://razonyasombro.com/`)
Comprobado mediante consultas DNS y HTTP reales el 08/12/2026:
- **Volumen real compilado y publicado:** **55 páginas HTML** totales; **52 URLs canónicas** en `sitemap-0.xml`; **3 páginas excluidas con `noindex, follow`** (`/404.html`, `/embed/rosario/`, `/parroquias/`).
- **HTTP → HTTPS:** `http://razonyasombro.com/` y rutas con query params (ej. `http://razonyasombro.com/rosario/misterios-dolorosos?utm_source=test`) redirigen en **un solo salto `HTTP 301`** a `https://razonyasombro.com/.../` preservando query string y normalizando trailing slash. **[CORRECTO / SIN ACCIÓN]**
- **Trailing slash:** `https://razonyasombro.com/rosario/misterios-dolorosos` → `HTTP 301` a `/rosario/misterios-dolorosos/`. **[CORRECTO / SIN ACCIÓN]**
- **Error 404 real:** `https://razonyasombro.com/ruta-inexistente-test-404/` devuelve `HTTP 404 Not Found` con `X-Robots-Tag: noindex, follow`. **[CORRECTO / SIN ACCIÓN]**
- **`robots.txt` y sitemaps:** `robots.txt`, `sitemap-index.xml` y `sitemap-0.xml` devuelven `HTTP 200 OK` con `Content-Type` correcto. **[CORRECTO / SIN ACCIÓN]**
- **Subdominio `www.razonyasombro.com`:** `Resolve-DnsName www.razonyasombro.com` sigue devolviendo **NXDOMAIN (sin resolución DNS)**. **[CRÍTICO]**
- **Cabecera HSTS (`Strict-Transport-Security`):** **Ausente** en las respuestas HTTPS de producción. **[MEDIO]**

### 1.3. Funcionalidades Terminadas (NO Repetir)
- Arquitectura estática Astro + Preact + Tailwind + Pagefind (6.883 palabras indexadas en `es` y `en`).
- Redirecciones 301 en `src/worker.ts` (HTTPS, trailing slash, redirecciones históricas `/santos/estudios-medicos-y-santo-oficio` y `/en/rosary`, 404 estricto).
- Cluster completo del Santo Rosario (`/rosario/`, `/rosario/como-rezar/`, `/rosario/misterios-de-hoy/`, `/rosario/misterios-gozosos/`, `/rosario/misterios-luminosos/`, `/rosario/misterios-dolorosos/`, `/rosario/misterios-gloriosos/`) con precisión doctrinal según *Rosarium Virginis Mariae* n. 38.
- Cluster completo de la Divina Misericordia (`/divina-misericordia/`, `/rosario/coronilla-divina-misericordia/`, `/divina-misericordia/hora-de-la-misericordia/`, `/divina-misericordia/fiesta-de-la-misericordia/`, `/santos/faustina-kowalska/`).
- App interactiva `RosaryApp.tsx` (Rosario + Coronilla en ES/EN/LA) y `CoronillaInteractiveApp.tsx`.
- Endpoints Workers AI `/api/consuelo` y `/api/apologetica` con fallback estático.
- Scripts CI de verificación (`npm run check`, `npx tsc --noEmit`, `node scripts/ci-verify-seo.mjs`): **0 errores**, **0 enlaces rotos**, **25 licencias validadas**, **hreflang 100% recíproco**.

---

## 2. DIAGNÓSTICO SEO ACTUALIZADO Y ESTADO DE INDEXACIÓN

### 2.1. Transparencia sobre Integraciones (Windsor.ai, GSC y GA4)
En este entorno de auditoría **no existe un conector MCP ni credenciales API activas** de Windsor.ai, Google Search Console ni Google Analytics Data API (`list_plugin_accounts`: sin cuentas conectadas). Por tanto, el análisis cuantitativo se apoya estrictamente en los datos reales provistos por el titular extraídos vía Windsor.ai y en auditoría técnica directa del sitio:

| Métrica (GSC vía Windsor.ai) | Período anterior | 30/11/2026 – 06/12/2026 | Lectura técnica |
| :--- | :---: | :---: | :--- |
| Impresiones | 59 | **73** (+23,7%) | Crecimiento inicial muy temprano; el sitio está en fase de descubrimiento/prueba. |
| Clics | — | **0** | Esperable con posición media 60,49 (página 6 de Google). |
| CTR | — | **0%** | No es aún un problema de CTR sino de **ranking/autoridad e intención exacta**. |
| Posición media | 58,24 | **60,49** (-2,25) | Retroceso leve típico al entrar más consultas nuevas en posiciones 40–80. |

### 2.2. Estado de Indexación (Distinción Estricta)
- **Publicadas (HTTP 200):** 55 páginas (52 indexables).
- **En Sitemap (`sitemap-0.xml`):** 52 URLs canónicas (incluyendo los 3 nuevos misterios de Fase 6 y las 3 nuevas páginas de Divina Misericordia de Fase 8).
- **Indexadas en Google:** **No verificable desde CLI sin acceso a GSC API.** Que una URL devuelva HTTP 200 y esté en el sitemap **no demuestra indexación**. El último informe histórico de GSC (05/11/2026) reportaba 52 indexadas y 41 excluidas (con 2 motivos de exclusión pendientes de identificar, probablemente URLs `http://` antiguas, URLs sin trailing slash o `Descubierta: actualmente sin indexar`).
- **Páginas con impresiones confirmadas (30/11 – 06/12):** `/rosario/misterios-dolorosos/`, `/rosario/misterios-de-hoy/`, `/rosario/`, `/en/divine-mercy-chaplet/`, `/milagros-eucaristicos/lanciano/`.

---

## 3. PROBLEMAS TÉCNICOS COMPROBADOS (CLASIFICADOS POR SEVERIDAD)

### [CRÍTICO]
1. **`www.razonyasombro.com` sin registro DNS (NXDOMAIN)**
   - **Evidencia:** `Resolve-DnsName www.razonyasombro.com` falla sin respuesta. `src/worker.ts` (líneas 539–557) ya tiene la redirección 301 preparada, pero ninguna petición alcanza el Worker.
   - **Impacto SEO:** Cualquier enlace externo, mención o usuario que escriba `www.razonyasombro.com` recibe un error de conexión en lugar de redirigir al dominio canónico.
2. **Enlazado interno gravemente deficiente en páginas de alto valor (casi huérfanas)**
   - **Evidencia (auditoría de `dist/` sobre enlaces dentro de `<main>`):**
     - `/milagros-eucaristicos/lanciano/` (una de las 5 URLs con impresiones en GSC): **`totalIn = 1`, `mainIn = 1`** (solo enlazada desde el hub `/milagros-eucaristicos/`).
     - `/jesus/sermon-de-la-montana-bienaventuranzas/` (histórico 18 imp.): **`totalIn = 1`, `mainIn = 1`**.
     - `/biblia/salmo-91-oracion-de-proteccion/`, `/biblia/salmo-23-el-senor-es-mi-pastor/`, `/biblia/esperanza-ante-el-sufrimiento/`: **`totalIn = 1`, `mainIn = 1`**.
     - `/milagros-eucaristicos/legnica/`, `/jesus/el-buen-samaritano/`, `/jesus/parabola-del-hijo-prodigo/`, `/ciencia-y-fe/criterios-vaticano-apariciones-sobrenaturales/`: **`totalIn = 1`, `mainIn = 1`**.
   - **Impacto SEO:** Google interpreta páginas con un solo enlace interno contextual como contenido secundario de baja prioridad, lo que explica posiciones ~60 pese a tener 1.400+ palabras de calidad.
3. **PWA / Funcionamiento offline del Rosario roto en producción**
   - **Evidencia:** `public/sw-rosario.js` (líneas 4–10 y 45–59) solo cachea rutas que empiezan por `/rosario` (`url.pathname.startsWith('/rosario')`). **No cachea `/_astro/*.js`, `/_astro/*.css` ni `/fonts/*.woff2`**, ni tampoco las nuevas páginas `/rosario/misterios-gozosos/`, `dolorosos`, `gloriosos`, `luminosos`, `coronilla-divina-misericordia`.
   - **Impacto UX/Técnico:** Sin conexión a internet, la página HTML carga pero el bundle de Preact (`RosaryApp`) y la hoja de estilos fallan, impidiendo rezar offline pese a que el sitio y `public/manifest.json` (línea 4) prometen *"funcionamiento 100% offline"*.

### [ALTO]
4. **JSON-LD duplicado en la Home (`/`)**
   - **Evidencia:** `src/layouts/BaseLayout.astro` (líneas 37–63) emite `Organization` + `WebSite` en todas las páginas, y `src/pages/index.astro` (líneas 66–92 y 108) emite un **segundo bloque** `WebSite` + `Organization` con el mismo `@id` pero distinta estructura (`inLanguage: 'es'` vs `'es-LA'`). Resultado en `dist/index.html`: `schemas=[Organization,WebSite,WebSite,Organization]`.
5. **Desajuste semántico en H2 de los Misterios del Rosario frente a consultas reales de GSC**
   - **Evidencia:** Las consultas activas en GSC son `primer misterio doloroso`, `cuarto misterio doloroso`, `misterios dolorosos del santo rosario`. En `src/pages/rosario/misterios-dolorosos.astro` (líneas 145–153), el texto `"Primer Misterio Doloroso"` está dentro de un `<span>`, mientras el `<h2>` solo dice `"La Oración y Agonía de Jesús en el Huerto de Getsemaní"`. Ocurre lo mismo en los 5 misterios de las 4 páginas (`gozosos`, `luminosos`, `dolorosos`, `gloriosos`).
6. **Imágenes sin optimizar de gran peso en `dist/_astro/` (riesgo LCP / Core Web Vitals)**
   - **Evidencia:**
     - `buenos-aires-parroquia-santa-maria.D0RLbrAI.jpg`: **3.581 KB (3,5 MB)**
     - `sabana-santa-completa.B28Uu7fz.jpg`: **1.074 KB (1,07 MB)**
     - `guadalupe-basilica-tepeyac.Db1lGRmZ_Z1fjKXl.webp`: **939 KB**
     - `asisi-santuario-spogliazione.DRoNvwRo_Z1xf07N.webp`: **788 KB**
     - `rosario-manos-devocion.DJkTE1TS.jpg`: **692 KB**
   - **Causa:** Algunas imágenes originales en `src/assets/` tienen resoluciones masivas y se emiten copias `.jpg` sin comprimir para `og:image`/Schema o WebP de ancho excesivo.
7. **`run_worker_first: true` en `wrangler.jsonc` penaliza caché estática y consumo de Worker**
   - **Evidencia:** `wrangler.jsonc` (línea 12). Al interceptar el 100% de las solicitudes —incluidos archivos inmutables `/_astro/*`, `/fonts/*`, `/images/*`—, se observó `CF-Cache-Status: MISS` en la mayoría de respuestas HTML y se ejecutan invocaciones de Worker innecesarias para assets estáticos. Puede optimizarse usando `run_worker_first: ["/api/*", "/404*", ...]` junto con Cloudflare Redirect Rules en Edge para HTTPS/WWW/trailing slash, o añadiendo cabeceras `Cache-Control` explícitas.
8. **Inconsistencia en `/en/divine-mercy-chaplet/` (página con impresiones reales en GSC)**
   - **Evidencia:** `src/pages/en/divine-mercy-chaplet.astro`:
     - Línea 92: `alternateUrl="/santos/faustina-kowalska/"` contradice su propio `hreflang="es"` de la línea 10 (`https://razonyasombro.com/rosario/coronilla-divina-misericordia/`). El selector de idioma envía a los usuarios a la biografía de Santa Faustina en lugar de la Coronilla.
     - Línea 24: usa `og-default.jpg` en vez de una imagen específica.
     - No embebe el visor interactivo de la Coronilla (obliga a navegar a `/en/interactive-rosary/`).
     - Línea 239: afirma *"Jesus attached fourteen specific spiritual promises"* y luego solo lista 4, sin aclarar que la lista de "14 promesas" es una compilación devocional de pasajes del *Diario* y no una lista numerada dictada por Cristo.

### [MEDIO]
9. **Saltos en la jerarquía de encabezados (`H1→H3`, `H2→H4`, `H1→H4`) en 23 páginas**
   - **Evidencia:** Detectado por script de auditoría en `dist/` en todos los artículos de `FactLayout.astro` (`lanciano`, `buenos-aires`, `sokolka`, `legnica`, `sabana-santa`, `guadalupe`, `lourdes`, `padre-pio`, `fatima`) y hubs (`/ciencia-y-fe/`, `/milagros-eucaristicos/`, `/santos/`, `/padre-pio/`, `/virgen-de-fatima/`, `/oracion/`). Perjudica accesibilidad (lectores de pantalla) y estructura semántica.
10. **Páginas hub con contenido insuficiente (Thin Content < 250 palabras, en sitemap)**
    - **Evidencia:**
      - `/virgen-de-fatima/`: **102 palabras** (solo enlaza a 1 artículo).
      - `/padre-pio/`: **108 palabras** (solo enlaza a 1 artículo; históricamente tuvo 15 imp. en pos. 5,60).
      - `/santos/`: **228 palabras**.
      - `/en/`: **232 palabras**.
      - `/milagros-eucaristicos/`: **240 palabras**.
11. **Titles demasiado cortos y falta de Schema `Article` en Salmo 91 y Salmo 23**
    - **Evidencia:**
      - `/biblia/salmo-91-oracion-de-proteccion/`: `<title>` de **26 caracteres** (`Salmo 91 | Razón y Asombro`), desperdiciando la intención *"Oración de Protección"*; sin Schema `Article`.
      - `/biblia/salmo-23-el-senor-es-mi-pastor/`: `<title>` de **26 caracteres** (`Salmo 23 | Razón y Asombro`), desperdiciando *"El Señor es mi Pastor"*; sin Schema `Article`.
12. **Duplicación potencial de evento `scroll` 90% en GA4 y cobertura incompleta**
    - **Evidencia:** `src/components/global/GoogleAnalytics.astro` (líneas 77–80) envía `window.trackGAEvent('scroll', { percent_scrolled: 90 })`. Si *Enhanced Measurement* está activo en la propiedad GA4 (`G-H1RZ545XS3`), GA4 ya dispara automáticamente el evento `scroll` al 90%, generando doble conteo. Además, `rosary_nav_click` (línea 134) solo mide `/rosario/*` y no `/divina-misericordia/*`.
13. **Falta cabecera HSTS (`Strict-Transport-Security`)**
    - **Evidencia:** Ninguna respuesta HTTPS de producción incluye `Strict-Transport-Security`.
14. **Manifest PWA incompleto para instalabilidad Android/Chrome**
    - **Evidencia:** `public/manifest.json` solo declara un ícono SVG (`/favicon.svg`), sin íconos PNG `192x192` ni `512x512` (requeridos por Chrome para el prompt de instalación PWA).

### [BAJO]
15. **Ramas Git obsoletas en local y remoto** (`fix/fase-4-coherencia`, `seo/fase-*`).
16. **15 hints de TypeScript/Astro en `astro check`** (propiedades `trackGAEvent` sin declarar en `Window` en `GoogleAnalytics.astro`, `z.string().url()` deprecado en Zod, variables sin usar en `apoyar.astro` y `ArticleLayout.astro`).

### [CORRECTO / SIN ACCIÓN]
- Redirección `http://` → `https://` en un solo salto `301` con preservación de path y query string.
- Normalización de trailing slash `301`.
- Respuesta `404 Not Found` real con `noindex, follow`.
- `robots.txt` y `sitemap-index.xml` / `sitemap-0.xml` válidos y limpios (0 URLs `noindex` en sitemap).
- 0 títulos duplicados, 0 metadescripciones duplicadas, 0 enlaces internos rotos en 55 páginas, 0 imágenes sin `alt` o dimensiones.
- Hreflang 100% recíproco en todas las páginas bilingües.
- Privacidad en GA4 (sin PII, `anonymize_ip: true`, sin Google Signals ni personalización publicitaria, desactivado en `localhost`).

---

## 4. AUDITORÍA EDITORIAL, DOCTRINAL Y DE FUENTES PRIMARIAS

### 4.1. Cluster del Rosario
- **Fortalezas:** Las 4 guías de misterios superan las 1.500–1.700 palabras cada una, citan la Vulgata (Torres Amat 1825) y *Rosarium Virginis Mariae* n. 38 con rigor doctrinal.
- **Debilidades detectadas:**
  - `/rosario/misterios-de-hoy/` solo tiene **477 palabras** de HTML estático porque las meditaciones se renderizan vía Preact (`RosaryApp`). Google ve menos texto estático del que percibe el usuario. Conviene añadir un bloque estático resumido con los 20 misterios y enlaces directos a cada misterio.
  - En `/rosario/misterios-dolorosos/` (y los otros 3), los `<h2>` no contienen la frase exacta *"Primer Misterio Doloroso"*, *"Cuarto Misterio Doloroso"*, etc., reduciendo la relevancia para las consultas long-tail que ya generan impresiones.
  - No existe parámetro URL (ej. `/rosario/?misterio=dolorosos`) para que los botones de las páginas de misterios abran el Rosario Interactivo directamente en ese juego de misterios.

### 4.2. Ciencia y Milagros
- **Inexactitud de fecha en Home (`src/pages/index.astro`, línea 22):** Dice *"El Santo Sudario de Turín (rayos X WAXS 2024)"*. El estudio de Liberato De Caro et al. en *Heritage* (vol. 5, n. 2, pp. 860–870) es de **2022** (como correctamente indica `sabana-santa-de-turin.mdx`). Debe corregirse a `2022`. **[ALTO]**
- **URL de fuente sospechosa en Lanciano (`src/content/milagros/lanciano.mdx`, línea 26):** El estudio de Odoardo Linoli (*Quaderni Sclavo*, 1971) enlaza a `https://www.temesdavui.org` (revista catalana), que no es la fuente primaria del artículo de 1971. Debe verificarse o retirarse la URL errónea conservando la cita bibliográfica exacta de *Quaderni Sclavo*. **[ALTO]**
- **Oportunidad perdida de enlazado en Lanciano (`lanciano.mdx`, línea 64):** Menciona *Buenos Aires* y la *Síndone de Turín* sin enlazar a `/milagros-eucaristicos/buenos-aires/` ni a `/ciencia-y-fe/sabana-santa-de-turin/`.
- **Guadalupe (`virgen-de-guadalupe-tilma.mdx`):** Ya documentado en `docs/CLAIMS_TO_VERIFY.md`: la afirmación sobre la degradación del ayate en *"20 a 30 años"* carece de cita botánica/agronómica indexada; conviene matizarla como estimación histórica citada en la literatura guadalupana y no como dato de laboratorio.
- **Lourdes (`lourdes-bureau-medical.mdx`), Buenos Aires (`buenos-aires.mdx`) y Sokółka (`sokolka.mdx`):** Excelente extensión (1.300–1.745 palabras) y rigor; requieren únicamente enriquecer el enlazado cruzado entre sí y corregir saltos `H1→H3` / `H2→H4` del layout.

### 4.3. Santos y Espiritualidad
- **San Carlo Acutis (`src/content/santos/carlo-acutis.mdx`):**
  - Líneas 58–59: Menciona **Lanciano** y **Buenos Aires** sin enlazar a los expedientes del propio sitio.
  - Línea 22: La fuente del Dicasterio indica *"fijando su canonización para el Jubileo 2025"* sin actualizar con el decreto/fecha efectiva de su canonización (verificar boletín oficial de la Santa Sede de septiembre de 2025 antes de redactar el dato exacto).
- **Padre Pío (`/padre-pio/` vs `/padre-pio/estudios-medicos-y-santo-oficio/`):** El hub `/padre-pio/` tiene solo **108 palabras** y compite o diluye relevancia con el artículo principal (1.668 palabras). Conviene enriquecer `/padre-pio/` con biografía sintética, espiritualidad del confesonario y enlaces al Rosario y a los estigmas.
- **Santa Faustina (`/santos/faustina-kowalska/`):** Bien conectada tras la Fase 8; conviene revisar la afirmación de *"coincidencia milimétrica 1:1"* con la Sábana Santa (línea 62) para distinguir claramente entre el documental/investigación divulgativa de Daniel diSilva y un peritaje forense revisado por pares.
- **Bienaventuranzas (`/jesus/sermon-de-la-montana-bienaventuranzas/`) y Salmos (`/biblia/salmo-91-*`, `/biblia/salmo-23-*`):** Gran calidad de contenido (1.280–1.563 palabras), pero **aislados** (`mainIn = 1`). Necesitan enlaces contextuales desde la Home, `/oracion/`, `/consuelo/` y entre artículos de `/jesus/` y `/biblia/`.

---

## 5. PROBLEMAS DE MEDICIÓN, GA4 Y WINDSOR.AI

1. **GA4 (`G-H1RZ545XS3`):**
   - El evento personalizado `scroll` al 90% (`GoogleAnalytics.astro:79`) puede duplicar el evento nativo de *Enhanced Measurement*. Recomendación: renombrar a `reading_depth` (`50`, `90`) o desactivar el scroll nativo en la consola de GA4.
   - Falta verificar en vivo en la consola de GA4 (DebugView / Informes de Eventos) que `rosary_start`, `rosary_complete`, `chaplet_start`, `chaplet_complete` y `rosary_nav_click` estén recibiendo tráfico real desde el 16/11/2026.
   - La caída histórica de tráfico directo (104 → 16 sesiones en noviembre) probablemente reflejó el filtrado de tráfico propio/bots o la estabilización HTTPS/exclusión de `localhost`, pero requiere cruzar en GA4 la dimensión *Hostname* y *Session default channel group* para confirmarlo.
2. **Windsor.ai (Google Search Console + GA4):**
   - Actualmente solo entrega un resumen agregado semanal de GSC. Para tomar decisiones accionables se necesita:
     - **Conectar la propiedad correcta de GSC:** Preferiblemente la **Propiedad de Dominio (`sc-domain:razonyasombro.com`)** en lugar de solo el prefijo `https://`, para detectar si aún quedan impresiones residuales en `http://` o `www.`.
     - **Extraer dimensiones combinadas:** `query` + `page` + `country` + `device` (no solo totales), y ampliar ventana a **28 días y 90 días** (7 días con 73 impresiones tiene demasiado ruido estadístico).
     - **Conectar GA4 en Windsor.ai** (propiedad `G-H1RZ545XS3`) y cruzar `landingPage` con `sessions`, `engagedSessions` y `eventCount` por nombre de evento (`rosary_start`, `chaplet_start`).
     - **Revisar directamente en la interfaz de GSC** (Windsor.ai no siempre expone el detalle completo de cobertura) los **2 motivos de exclusión** de las 41 URLs no indexadas y enviar a inspección las 6 URLs nuevas de Fases 6 y 8.

---

## 6. PLAN DE EJECUCIÓN PRIORIZADO (IMPACTO / ESFUERZO / RIESGO)

| Prioridad | Tarea | Severidad | Impacto SEO/UX | Esfuerzo | Riesgo |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **1** | Crear registro DNS `CNAME www → razonyasombro.com` (Proxied) en Cloudflare + activar HSTS | CRÍTICO | Muy Alto | 5 min (manual) | Nulo |
| **2** | Plan de enlazado interno contextual para páginas casi huérfanas (`lanciano`, `bienaventuranzas`, `salmo-91`, `salmo-23`, `acutis`, `misterios-de-hoy`) | CRÍTICO | Muy Alto | Medio (2–3 h) | Bajo |
| **3** | Optimizar H2 semánticos en los 4 archivos de Misterios del Rosario (`Primer Misterio Doloroso: ...`) + bloque estático en `misterios-de-hoy` + soporte `?misterio=` en `RosaryApp` | ALTO | Muy Alto | Medio (2 h) | Bajo |
| **4** | Reparar PWA offline (`public/sw-rosario.js` para cachear `/_astro/*` y fuentes + iconos PNG en `manifest.json`) | CRÍTICO | Alto (UX) | Medio (1–2 h) | Bajo |
| **5** | Corregir `/en/divine-mercy-chaplet/` (`alternateUrl`, imagen OG, matiz doctrinal de las "14 promesas", CTA/modo Coronilla) y eliminar JSON-LD duplicado en `index.astro` | ALTO | Alto | Bajo (1 h) | Nulo |
| **6** | Corregir imprecisiones editoriales/fuentes (`WAXS 2024→2022` en Home, URL `temesdavui.org` en Lanciano, actualización canonización Carlo Acutis, matiz biométrico Faustina) | ALTO | Alto (E-E-A-T) | Bajo (1 h) | Nulo |
| **7** | Optimizar imágenes pesadas (`buenos-aires` 3,5 MB, `sabana-santa` 1 MB, `guadalupe` 939 KB) y ajustar `wrangler.jsonc` / caché estática | ALTO | Alto (CWV) | Medio (2 h) | Medio |
| **8** | Enriquecer hubs thin content (`/padre-pio/`, `/virgen-de-fatima/`, `/milagros-eucaristicos/`) + mejorar `<title>` y añadir Schema `Article` en Salmo 91 y Salmo 23 | MEDIO | Medio-Alto | Medio (2–3 h) | Bajo |
| **9** | Corregir saltos de encabezados (`H1→H3`, `H2→H4`) en `FactLayout.astro`, `ArticleLayout.astro` y hubs | MEDIO | Medio (A11y) | Bajo (1 h) | Nulo |
| **10** | Evitar duplicación del evento `scroll` 90% en `GoogleAnalytics.astro` + trackear navegación de `/divina-misericordia/` | MEDIO | Medio (Datos) | Bajo (30 min) | Nulo |

---

*Auditoría concluida sin modificaciones de código ni despliegues. A la espera de autorización para iniciar la fase de implementación.*
