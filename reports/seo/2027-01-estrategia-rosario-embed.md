# Estrategia del Rosario Interactivo y Widget `/embed/rosario/` — Razón y Asombro (Enero 2027)

**Fecha:** 28 de diciembre de 2026 (Plan operativo Enero 2027)  
**Rama de mejoras compatibles con congelamiento SEO:** `feat/rosary-embed-ux` (`ffea68c`)  
**Pull Request #2 (abierto para tu revisión, NO fusionado):** [https://github.com/andrescarrizo1/sitio-catolico/pull/2](https://github.com/andrescarrizo1/sitio-catolico/pull/2)  
**Vista previa de Cloudflare verificada:** [https://829759cc-sitio-catolico.carrizo226.workers.dev/](https://829759cc-sitio-catolico.carrizo226.workers.dev/)

---

## 1. Por qué `/embed/rosario/` es nuestro mayor activo de difusión

A diferencia de los artículos informativos (que compiten en Google con sitios DR 80–95), el **Santo Rosario Interactivo** ofrece una utilidad diaria real que **parroquias, colegios, movimientos y grupos de oración** pueden incrustar gratis en sus propios sitios web:
- **100 % gratuito**, sin publicidad, sin registro obligatorio y sin cookies publicitarias ni venta de datos.
- **Misterios automáticos según el día de la semana** (Gozosos, Luminosos, Dolorosos o Gloriosos).
- **Textos completos en español y latín** + citas bíblicas (Torres Amat, 1825, dominio público).
- **Incluye también la Coronilla de la Divina Misericordia** (`/embed/rosario/#prayer=coronilla`).
- **Compatible con cualquier CMS:** WordPress, Blogger, Wix, Squarespace, Webflow o HTML plano.
- **Retención verificada en usuarios reales:** en GA4 (28d), la página `/rosario/` promedia `14 min 44 s` de interacción por sesión.

---

## 2. Auditoría técnica y de UX del widget (verificada en código y preview)

| Dimensión | Evaluación | Evidencia verificada |
| :--- | :---: | :--- |
| **Experiencia móvil (`390×844`)** | ✅ Excelente | Probado en vivo en preview de Cloudflare (`829759cc`): sin desbordamiento horizontal en `/embed/rosario/` (`bodyWidth: 374.67 px`) ni en `/parroquias/` (`iframe` de `342.67×760 px`). Barra fija inferior de `34 px` limpia y legible. |
| **Velocidad de carga** | ✅ Excelente | Generación estática Astro + isla Preact (`client:load`), fuentes WOFF2 auto-hospedadas, sin scripts de publicidad ni trackers invasivos; `Lighthouse CI` en verde en PR #2 (`2 min`, 3 runs simulados en móvil por ruta). |
| **Accesibilidad** | ✅ Mejorada en PR #2 | Controles de teclado (`Space` / `ArrowRight` / `ArrowLeft`), `role="contentinfo"` + `aria-label` en barra de atribución, `aria-hidden="true"` en elementos decorativos, `focus-visible` con anillo ámbar, `aria-pressed` en selector de variantes y `aria-live="polite"` al copiar código. |
| **Seguridad del `<iframe>`** | ✅ Correcta | En `src/worker.ts`, la cabecera `Content-Security-Policy: frame-ancestors *;` y la eliminación de `X-Frame-Options` se aplican **exclusivamente** a rutas `/embed/*`. Todo el resto del sitio mantiene protección estricta contra *clickjacking* (`SAMEORIGIN`). |
| **SEO / Noindex** | ✅ Correcta | Tanto `/embed/rosario/` como `/parroquias/` tienen `noindex={true}` y están excluidas de `sitemap-0.xml` (`52` URLs sin cambios), evitando duplicar contenido contra `/rosario/`. |
| **Atribución hacia Razón y Asombro** | ✅ Mejorada en PR #2 | Barra fija inferior `#embed-attribution-bar` con dos enlaces visibles y clicables: **`Razón y Asombro`** → `https://razonyasombro.com/` y **`Pantalla completa`** → `https://razonyasombro.com/rosario/`. |
| **Instrucciones de integración** | ✅ Mejorada en PR #2 | Botón **Copiar código** en 1 clic, selector dinámico **Santo Rosario / Coronilla**, vista previa interactiva en vivo (`<iframe loading="lazy">`) e instrucciones para **WordPress**, **HTML**, **Blogger** y **Wix / Squarespace / Webflow**. |

---

## 3. Mejoras implementadas en PR #2 (100 % compatibles con el congelamiento SEO)

Cero modificaciones a `<title>`, `meta description`, copy de páginas indexadas, enlaces internos editoriales, canonicals, sitemap, hreflang o JSON-LD. Solo **3 archivos** (`+206 / -34`):

1. **[src/components/rosario/RosaryApp.tsx](../../src/components/rosario/RosaryApp.tsx):**
   - **Deduplicación de `rosary_complete` y `chaplet_complete`:** nuevo estado `hasTrackedComplete` que evita registrar duplicados si un usuario retrocede y vuelve a avanzar en la última cuenta. Ambos flags (`hasTrackedStart` y `hasTrackedComplete`) se reinician limpiamente en `resetCounter()` y `switchPrayerType()`.
   - **Sincronización en vivo de `hashchange`:** cambiar entre `#prayer=coronilla` y `#misterio=dolorosos` en la misma pestaña actualiza el widget inmediatamente sin recargar.
2. **[src/pages/embed/rosario.astro](../../src/pages/embed/rosario.astro):**
   - Enlace de marca **`Razón y Asombro`** → `https://razonyasombro.com/`, `aria-hidden="true"` en iconos decorativos y `focus-visible` visible para navegación por teclado.
3. **[src/pages/parroquias.astro](../../src/pages/parroquias.astro):**
   - Selector **Santo Rosario / Coronilla**, botón **Copiar código** con estado accesible (`aria-live="polite"`), instrucciones para **Blogger**, vista previa interactiva en vivo y precisión en la nota de privacidad.

### Resultados de pruebas en Cloudflare Preview (`829759cc-sitio-catolico.carrizo226.workers.dev`)
- **CI en PR #2 (`ffea68c`):** `3/3` controles en verde (`CI & SEO Verification`: `31 s`, `Lighthouse CI`: `2 min`, `Workers Builds`: `45 s`).
- **`/parroquias/`:** Selector actualizó código y `src` del iframe correctamente; botón cambió a **`¡Copiado!`**; iframe OK en escritorio (`832×760`) y móvil (`342.67×760`); `0` errores de consola.
- **`/embed/rosario/`:** Barra con ambos enlaces clicables verificada en escritorio y móvil (`390×844`); `0` errores de consola.
- **`/rosario/#prayer=coronilla` → `#misterio=dolorosos`:** Cambio instantáneo en la misma pestaña (`Coronilla` → `Comenzar el Santo Rosario (Misterios Dolorosos) →`); `0` errores de consola.

---

## 4. Plan de distribución por segmento

| Segmento | Caso de uso real | Variante recomendada | Canal de difusión |
| :--- | :--- | :--- | :--- |
| **Parroquias y santuarios** | Sección de *Oración diaria* o *Recursos* en la web parroquial (sin mantener audios ni apps propias). | `/embed/rosario/` (Rosario del día) | Correos personalizados Oleada 1–2 (`catedralderosario.org.ar`, `parroquiadelrosario.es`, `delrosario.org.ar`) |
| **Grupos de oración y santuarios de Divina Misericordia** | Página fija para el rezo de las 15:00 / 3:00 PM o novenas. | `/embed/rosario/#prayer=coronilla` | Comunidades de oración y apostolados marianos |
| **Colegios y universidades católicas** | Enlace/iframe en el aula virtual de Pastoral o página para familias en octubre (mes del Rosario) y Cuaresma. | `/embed/rosario/` + `/rosario/como-rezar/` | Equipos de Pastoral escolar/universitaria (ej. UCA en Oleada 2) |
| **Catequistas y portales de recursos** | Complemento visual en lecciones sobre los misterios de la vida de Cristo. | `/parroquias/` + `/rosario/como-rezar/` | Arguments ES, Recursos Católicos AR, Catholic-Link |
| **Bloggers católicos (WordPress / Blogger)** | Página dedicada *"Rezar el Rosario hoy"* integrada en 1 minuto con `HTML/JavaScript` o bloque HTML. | `/embed/rosario/` | Web Católico de Javier, blogs independientes |

### Ideas futuras (después de enero 2027, NO implementar durante el congelamiento)
- **Versión en inglés `/en/embed/rosary/`:** solo si `/en/interactive-rosary/` y `/en/shroud-of-turin/` muestran tracción orgánica sostenida en EE. UU./Reino Unido.
- **Parámetro opcional `#theme=light` / `#lang=la`:** evaluar únicamente si las primeras parroquias instaladoras lo solicitan.
- **Medición de embeds externos:** si el tráfico de `embed` crece, añadir `embed_origin` o verificar referrers de `/embed/rosario/` en GA4 (hoy `embed/rosario.astro` no carga `GoogleAnalytics.astro`, protegiendo aún más la privacidad del feligrés; los clics de atribución hacia `razonyasombro.com` llegan como tráfico de referencia normal).

---

## 5. Nota sobre privacidad exacta del widget
Confirmado en [src/pages/embed/rosario.astro](../../src/pages/embed/rosario.astro): **el widget `/embed/rosario/` NO incluye `GoogleAnalytics.astro` ni cookies de terceros**; solo utiliza `localStorage` en el navegador del propio usuario para recordar su progreso de cuentas y preferencias (idioma, sonido, vibración). Por eso es 100 % honesto presentarlo a parroquias y colegios como una herramienta **sin anuncios, sin registro y sin cookies publicitarias ni recopilación de datos personales**.
