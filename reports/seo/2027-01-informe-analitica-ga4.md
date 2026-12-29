# Informe de Configuración y Auditoría de Google Analytics 4 — Razón y Asombro (Enero 2027)

**Fecha de verificación:** 28 de diciembre de 2026 (último día completo de datos GA4: `2026-12-27`)  
**Cuenta:** `andres-cuenta` (`296860903`)  
**Propiedad:** **`Razón y Asombro`** (ID **`420470819`**; antes llamada `"la libertad avnazando"`)  
**Flujo web:** `pagina.web.catolica` (`16250959915`) | Medición: **`G-H1RZ545XS3`**

---

## 1. Cambios autorizados aplicados y verificados en GA4

| Acción solicitada | Estado | Evidencia exacta verificada |
| :--- | :---: | :--- |
| **Renombrar propiedad a `Razón y Asombro`** | ✅ **Completado** | Guardado en *Admin → Configuración de la propiedad → Propiedad* y confirmado tras recargar la página (`"la libertad avnazando"` → **`"Razón y Asombro"`**). |
| **Marcar `rosary_start` como Evento Clave** | ✅ **Completado** | Activado (**ON**) en *Admin → Visualización de datos → Eventos recientes* y visible en *Eventos clave*. |
| **Marcar `rosary_complete` como Evento Clave** | ✅ **Completado** | Activado (**ON**) en *Eventos recientes* y visible en *Eventos clave*. |
| **Marcar `donation_click` como Evento Clave** | ✅ **Completado** | No aparecía aún en *Eventos recientes* (`0` ocurrencias). Se creó mediante *Admin → Eventos → `+ Crear evento` → `Crear con código`* con nombre exacto `donation_click` y **`Marcar como evento clave` = ON**. |
| **NO marcar `reading_depth` como Evento Clave** | ✅ **Verificado** | Permanece **OFF** en *Eventos recientes* y **ausente** en *Eventos clave*. |
| **Lista final de `Eventos clave` (`4`)** | ✅ **Verificado** | `1.` `donation_click` (**ON**), `2.` `purchase` *(sistema por defecto, toggle bloqueado)*, `3.` `rosary_complete` (**ON**), `4.` `rosary_start` (**ON**). |
| **Filtro de datos `Internal Traffic`** | ✅ **En `Prueba` (`Testing`)** | Verificado en *Admin → Recogida y modificación de datos → Filtros de datos*: **`Internal Traffic` (`Tráfico interno`, `Excluir`)** en estado **`Prueba` (`Testing`)**. **NO se activó como filtro permanente.** |
| **Regla `IP Editor` (`207.248.126.75`)** | ⚠️ **Pendiente manual (bloqueo de frame auth)** | Al abrir *Flujos de datos → `pagina.web.catolica` → Configurar ajustes de etiquetas*, Google incrustó el modal de Tag Manager en un iframe que redirigió a `https://accounts.google.com` (bloqueado por política de seguridad del agente). **Paso único de 30 segundos para vos:** abrir esa pantalla manualmente en tu navegador y añadir la regla `IP Editor` (`traffic_type` = `internal`, `IP address equals` **`207.248.126.75`**). |

> **Nota sobre limitaciones:** No hubo falta de permisos de Editor/Administrador (se pudieron guardar el nombre de la propiedad y los Eventos Clave sin errores). La única barrera fue el frame de autenticación de `accounts.google.com` dentro del modal de Tag Manager.

---

## 2. Auditoría de duplicación de eventos en código (`GoogleAnalytics.astro`, `RosaryApp.tsx`, `apoyar.astro`)

| Evento | Archivo / Línea | ¿Riesgo de duplicación? | Estado |
| :--- | :--- | :---: | :--- |
| **`rosary_start` / `chaplet_start`** | `src/components/rosario/RosaryApp.tsx` (L461) | No | Ya estaba protegido por `hasTrackedStart`. En **PR #2 (`feat/rosary-embed-ux`)** ahora se reinicia limpiamente al pulsar Reiniciar (`resetCounter`) o cambiar entre Rosario/Coronilla (`switchPrayerType`). |
| **`rosary_complete` / `chaplet_complete`** | `src/components/rosario/RosaryApp.tsx` (L530) | ⚠️ **Sí (edge case)** | Antes **no tenía flag `hasTrackedComplete`**: si un fiel llegaba a la Salve, retrocedía una cuenta y volvía a avanzar, podía dispararse dos veces. **Corregido en PR #2 (`ffea68c`)** con `hasTrackedComplete` deduplicado. |
| **`donation_click`** | `src/components/global/GoogleAnalytics.astro` (L117) + `src/pages/apoyar.astro` | No | Un único listener delegado en `document` con `return;` inmediato tras detectar `isDonation` (`data-analytics-donation` o dominio de donación). El enlace activo de Monedita (`https://monedita.ar/razonyasombrocom`) dispara exactamente `1` evento por clic. *(Motivo por el que hoy marca `0`: todavía nadie hizo clic en el botón de donación en los últimos 28 días).* |
| **`reading_depth`** | `src/components/global/GoogleAnalytics.astro` (L74, L79) | No | Deduplicado con `scrolled50` y `scrolled90`. Permanece como métrica **secundaria** (no Evento Clave). |

---

## 3. Recepción real de eventos (`Informes → Eventos`, hasta `27 dic 2026`)

| Evento | Últimos 28d (`30 nov–27 dic 2026`) | Últimos 7d (`21–27 dic 2026`) | Diagnóstico |
| :--- | ---: | ---: | :--- |
| **Total (todos los eventos)** | `249` (`47` usu) | `52` (`16` usu) | Recolección activa. |
| `page_view` | `62` (`46` usu) | `15` (`15` usu) | Normal (muchas sesiones `Direct` de 1 página). |
| `session_start` | `51` (`46` usu) | `15` (`15` usu) | Normal. |
| `first_visit` | `44` (`44` usu) | `15` (`15` usu) | Normal. |
| `user_engagement` | `27` (`19` usu) | `7` (`7` usu) | Normal. |
| `scroll` | `24` (`12` usu) | `0` | Normal en semana navideña + ruido `Direct` 0s. |
| `reading_depth` *(secundario)* | `9` (`6` usu) | `0` | Funcionando (no marcado como Evento Clave). |
| `rosary_mystery_select` | `9` (`3` usu) | `0` | Funcionando. |
| `rosary_decade_progress` | `7` (`2` usu) | `0` | Funcionando. |
| `rosary_decade_jump` | `5` (`1` usu) | `0` | Funcionando. |
| **`rosary_start`** *(Evento Clave)* | `5` (`3` usu) | `0` | Funcionando y ya marcado como Evento Clave. |
| `rosary_nav_click` | `3` (`2` usu) | `0` | Funcionando. |
| `click` | `1` (`1` usu) | `0` | Funcionando. |
| `prayer_type_switch` | `1` (`1` usu) | `0` | Funcionando. |
| **`rosary_complete`** *(Evento Clave)* | `1` (`1` usu) | `0` | Funcionando (deduplicación lista en PR #2). |
| `chaplet_start` / `chaplet_complete` | `0` | `0` | Instrumentado en código; aún sin sesiones de Coronilla completadas. |
| **`donation_click`** *(Evento Clave)* | `0` | `0` | Instrumentado en código; aún sin clics. `/apoyar/` registró **`1` visita** en 28d (`11 dic`, `1` usu, `3` eventos) y `0` en 7d. |

---

## 4. Adquisición de tráfico (dimensiones estrictamente separadas)

> **No mezclar nunca** *Grupo de canales principal de la sesión* (`Organic Search`) con *Fuente / medio de la sesión* (`google / organic`).

### Últimos 7 días (`21–27 dic 2026` — Total: `16` sesiones, `0` con interacción, `1 s` medio, `52` eventos)
- **Grupo de canales principal:** `Direct`: `14` (`87,5 %`) | **`Organic Search`: `1`** (`6,25 %`, `0` int, `0 s`) | `Unassigned`: `1` (`6,25 %`, `4 s`).
- **Fuente / medio:** `(direct) / (none)`: `14` (`87,5 %`) | `(not set)`: `1` (`6,25 %`) | `bing / organic`: `1` (`6,25 %`) | **`google / organic`: `0`**.

### Últimos 28 días (`30 nov–27 dic 2026` — Total: `52` sesiones, `13` con interacción, `25 %` tasa, `1 m 46 s` medio)
- **Grupo de canales principal:** `Direct`: `36` (`69,23 %`, `5` int) | **`Organic Search`: `8`** (`15,38 %`, **`6` int, `75 %`, `1 m 21 s`**) | `Organic Social`: `4` (`7,69 %`, `1` int) | `Unassigned`: `3` (`5,77 %`, `0` int) | `Referral`: `1` (`1,92 %`, `1` int).
- **Fuente / medio:** `(direct) / (none)`: `36` (`69,23 %`) | `(not set)`: `3` | `facebook.com / referral`: `3` | `bing / organic`: `2` (`0` int) | **`google / organic`: `2` (`100 %` int, `4 m 50 s`, `22` eventos)** | `rd.search.yahoo.com / referral`: `2` | `aocr.org / referral`: `1` | `duckduckgo / organic`: `1` | `m.facebook.com / referral`: `1` | `pe.search.yahoo.com / referral`: `1`.

---

## 5. Próximos pasos manuales recomendados

1. **Crear la regla `IP Editor` (`207.248.126.75`)** en *Admin → Flujos de datos → `pagina.web.catolica` → Configurar ajustes de etiquetas → Mostrar más → Definir tráfico interno* (`traffic_type` = `internal`).
2. **Mantener el filtro `Internal Traffic` en modo `Prueba` durante al menos 48 horas** y revisar en *Tiempo real* / *Explorar* con la dimensión *Nombre del filtro de datos de prueba* = `Internal Traffic` antes de pasarlo manualmente a `Activo` (solo cuando tú lo autorices).
3. **Revisar y fusionar PR #2** si apruebas la deduplicación de `rosary_complete`, el fix de `hashchange` y las mejoras de `/embed/rosario/` y `/parroquias/`.
4. **Hacer una prueba real** de clic en el botón de Monedita (o desde vista previa/entorno real) solo después de definir la regla de tráfico interno, para confirmar en *Tiempo real* que `donation_click` entra como Evento Clave.
