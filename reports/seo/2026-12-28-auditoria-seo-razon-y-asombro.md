# Auditoría SEO Integral — Razón y Asombro

**Fecha del informe:** 28 de diciembre de 2026  
**Sitio auditado:** [https://razonyasombro.com/](https://razonyasombro.com/)  
**Propiedad GSC:** `sc-domain:razonyasombro.com`  
**ID de medición GA4:** `G-H1RZ545XS3` (Propiedad ID `420470819`, stream `pagina.web.catolica`)  
**Repositorio de producción auditado:** `https://github.com/andrescarrizo1/sitio-catolico` (`main` @ `72472ea`)  
**Alcance:** Estrictamente solo lectura en analítica y sin modificaciones al código del sitio ni a producción.

---

## 1. Resumen Ejecutivo

### Veredicto directo

**Razón y Asombro no está penalizado y no tiene un problema de calidad ni de retención de usuario.** Tiene **0 acciones manuales** en Google Search Console, **52 de 52 URLs del sitemap indexadas** (`200 OK`, canónicas exactas, sin bloqueos `noindex`) y una retención sobresaliente cuando llega tráfico real desde Google: en los últimos 90 días, `google / organic` registra **88,24 % de tasa de interacción y 7 min 13 s de tiempo medio por sesión** (y el Rosario interactivo llega a **14 min 44 s** de interacción media en los últimos 28 días).

El motivo verificable por el que hoy el sitio marca **0 clics orgánicos en los últimos 28 días** responde a una combinación de cuatro factores concretos:

1. **Problema principal: visibilidad / posicionamiento (no penalización ni UX).**  
   La posición media es **55,4** en los últimos 7 días y **53,6** en los últimos 28 días. En páginas 5 a 9 de Google el CTR natural es ~0 %. El dominio tiene apenas **2 meses de datos activos** (primera impresión en GSC: `27 oct 2026`; primer día de datos en GA4: `1 nov 2026`; sitemap enviado el `8 dic 2026`) y **autoridad externa prácticamente nula** (solo 1 referido editorial real en 90 días: `aocr.org`).
2. **Qué ocurrió con los 13 clics entre el 28 oct y el 10 nov (y por qué cayeron a 0).**  
   Los 13 clics históricos se concentraron **exclusivamente entre el `28 oct 2026` y el `10 nov 2026`**, cuando Google todavía estaba testando el sitio en búsquedas de marca o *long-tail* temprano: `/` (3 clics, pos `1,5`), `/rosario/` (3 clics, pos `7,8`), `/milagros-eucaristicos/buenos-aires/` (3 clics, pos `8,0`), `/acerca/` (1 clic, pos `3,7`), `/autor/` (1 clic, pos `8,0`), `/rosario/misterios-de-hoy/` (1 clic), `/padre-pio/estudios-medicos-y-santo-oficio/` (1 clic) y `/ciencia-y-fe/sabana-santa-de-turin/` (1 clic). A partir del `11–16 nov`, al consolidar e incorporar el clúster de misterios y Divina Misericordia, Google empezó a mostrar al sitio para consultas genéricas de altísima competencia (`misterios dolorosos`, `misterios de hoy`, `como rezar el rosario`) en posiciones `45–85`, desplazando la posición media global desde `~7–15` hasta `55+`. El bache temporal a `0` impresiones los días **`16` y `17 dic 2026`** coincide con la fecha de despliegue del `16 dic` (commits `2103be2` y `72472ea`) y se recuperó de inmediato a **18–29 impresiones/día del `20` al `26 dic`** (**+273,5 %** semana contra semana: `34 → 127` impresiones). *(Nota metodológica: la coincidencia temporal es correlación observada, no causalidad probada).*
3. **Fugas técnicas y editoriales verificadas que frenan el salto al Top 10.**  
   - `src/components/global/BaseHead.astro` recorta y sobrescribe `<title>` a `≤ 41` caracteres antes de añadir `| Razón y Asombro`, eliminando palabras clave decisivas (p. ej., falta *"Fátima"* en `/virgen-de-fatima/milagro-del-sol/`, faltan *"STURP"* y *"Carbono 14"* en Sábana Santa, falta gancho en San Carlo Acutis) y **contamina las 5 páginas `/en/*` con la marca en español `| Razón y Asombro`**.
   - Asimetría severa de enlazado interno: páginas de investigación con altísimo potencial reciben apenas **2 a 5 enlaces internos** (`virgen-de-guadalupe-tilma`: `2`, `lourdes-bureau-medical`: `2`, `criterios-vaticano`: `2`, `padre-pio/`: `2`, `padre-pio/estudios-medicos`: `3`, `milagro-del-sol`: `3`, `salmo-91`: `5`, `carlo-acutis`: `5`), mientras `/licencia/` recibe `102`, `/apoyar/` `70` y `/contacto/` `56`.
   - Contenido fino en `/rosario/como-rezar/` (`496` palabras, sin el texto completo de las oraciones para rezar) y en hubs temáticos (`226–395` palabras).
   - Bugs puntuales: asteriscos literales `*Salvifici Doloris*` en `<h1>` y `<h2>` de `/biblia/el-misterio-del-sufrimiento-en-la-biblia/`, JSON-LD duplicado en `/en/`, `Breadcrumbs.astro` en español dentro de `/en/*`, `publisher.logo` en formato SVG (`favicon.svg`), 9 enlaces internos con query params (`?misterio=`, `?prayer=`) y `/LICENCIAS.md` expuesto e indexable.
   - Higiene analítica deficiente en GA4: `0` eventos clave (*Key Events*) configurados, propiedad titulada `"la libertad avnazando"` y fuerte ruido automatizado en `Direct` (ej. `78` sesiones el `2 nov`, y `14` sesiones `Direct` de EE. UU./China/Francia en `/` con `0 s` de interacción entre el `20` y el `26 dic`).
4. **Cuestionamiento estratégico crítico.**  
   Hoy el proyecto está intentando competir de frente por *head terms* devocionales hiper-saturados (`misterios dolorosos`, `como rezar el rosario`, `misterios de hoy`) contra dominios institucionales de enorme autoridad (`vatican.va`, `dominicos.org`, `catholic.net`, `desdelafe.mx`, `hallow.com`), y además abrió una rama `/en/` de 5 páginas aisladas con marca española. Mientras tanto, las piezas donde **Google ya posiciona al sitio en Top 6–25** —investigación ciencia y fe con rigor documental (`Milagro de Buenos Aires`, `Padre Pío peritajes`, `Lourdes Bureau Médical`, `Sokółka`, `Tilma de Guadalupe`, `Carlo Acutis`, `Salmo 91`, `Shroud of Turin` EN)— están sub-enlazadas y con títulos recortados. Sin reforzar primero esos activos **y sin una campaña activa de enlaces entrantes reales** (usando `/embed/rosario/` y `/parroquias/`), publicar más artículos aislados no revertirá el estancamiento.

---

## 2. Verificación de Conexiones y Entorno

| # | Verificación solicitada | Estado | Evidencia exacta verificada |
| :---: | :--- | :---: | :--- |
| 1 | ¿Podemos consultar Google Search Console? | ✅ Sí (navegador) | Conectado en modo solo lectura vía navegador integrado (sin servidor MCP en `mcp_config.json`). Sesión activa: `andres (carrizo226@gmail.com)`. |
| 2 | ¿Podemos consultar Google Analytics 4? | ✅ Sí (navegador) | Conectado en modo solo lectura vía navegador integrado. No hay MCP ni plugin de GA4 instalado todavía. |
| 3 | ¿Qué propiedad y cuenta se consultan? | ✅ Confirmadas | **GSC:** `sc-domain:razonyasombro.com`. **GA4:** Cuenta `andres-cuenta` (ID `296860903`), propiedad `la libertad avnazando` (ID `420470819`, zona `Argentina GMT-03:00`, moneda `ARS`), flujo web `pagina.web.catolica` (Stream ID `16250959915`, URL `https://razonyasombro.com`, ID medición **`G-H1RZ545XS3`** — *"La recogida de datos ha estado activada en las últimas 48 horas."*). |
| 4 | ¿Qué herramientas y dimensiones están disponibles? | ⚠️ Parcial | Vía navegador: todos los informes de GSC (Rendimiento Web/Imagen, Consultas, Páginas, Países, Dispositivos, Aspecto, Días, Indexación, Sitemaps, Acciones Manuales) y GA4 (Adquisición, Fuentes/medios, Páginas de destino, Eventos, Países, Dispositivos, Tendencia diaria). Vía terminal/red: lectura HTTP en vivo de las 52 URLs del sitemap, Git y clonación de solo lectura. **Falta:** conector MCP directo de GSC/GA4 para automatización desatendida. |
| 5 | ¿Datos actuales o con retraso? | ✅ Actuales (latencia normal) | **GSC:** *"Última actualización: hace 3,5 horas"*; último día con datos completos: **`26 dic 2026`** (~2 días de retraso estándar). **GA4:** último día en reportes: **`27 dic 2026`** (`0` sesiones el 27; `3` el 26). Para comparar 1:1 ambas fuentes en 7d vs 7d se utilizó **`20–26 dic 2026` vs `13–19 dic 2026`**. |
| 6 | ¿Acceso al repositorio completo? | ⚠️ Desfase local | **Hallazgo operativo crítico:** la carpeta local `c:/Users/carri/OneDrive/Documentos/mi pagina web cristiana` **no es un repo Git** y está desactualizada (le faltan `/en/*`, `/divina-misericordia/*`, los 4 misterios dedicados, Salmos 23/91, Legnica, Apologética, Consuelo, Oración, etc.). Para no auditar código obsoleto, se clonó en solo lectura el repo real **`https://github.com/andrescarrizo1/sitio-catolico`** (`main` @ `72472ea`) y se rastrearon las **52 URLs vivas** de `https://razonyasombro.com/sitemap-0.xml`. |

---

## 3. Tabla de Métricas Comparativas (GSC y GA4)

### 3.1 Google Search Console (`sc-domain:razonyasombro.com`, Web — texto)

| Métrica | Últimos 7 días (`20–26 dic 2026`) | 7 días anteriores (`13–19 dic 2026`) | Variación 7d vs prev | Últimos 28 días (`29 nov–26 dic 2026`) | Últimos 3 meses (`26 oct–26 dic 2026`) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Clics totales** | `0` | `0` | `0` | `0` | `13` |
| **Impresiones totales** | `127` | `34` | **`+93` (`+273,5 %`)** | `322` | `995` |
| **CTR medio** | `0 %` | `0 %` | `0 pp` | `0 %` | `1,3 %` |
| **Posición media** | `55,4` | `56,8` | **`-1,4` (mejora leve)** | `53,6` | `38,3` |

- **Tipo de búsqueda Imagen (últimos 3 meses):** `0` clics, `10` impresiones, `0 %` CTR, posición media `73,3` (5 consultas con 1 impresión c/u).
- **Apariciones en búsqueda (*Search appearance*):** `0` filas (ningún *rich result* activo pese a tener `FAQPage`, `HowTo` y `BreadcrumbList` en JSON-LD).
- **Discover / Google Noticias:** No aparecen en la barra lateral de GSC (sin tráfico elegible).
- **Acciones manuales:** `No se ha detectado ningún problema`.
- **Sitemap (`https://razonyasombro.com/sitemap-index.xml`):** Enviado `8 dic 2026`, última lectura `28 dic 2026`, estado **`Correcto`**, **`52` páginas descubiertas**, `0` vídeos.
- **Indexación de páginas (actualizado `24/12/26`):**
  - **Indexadas:** **`52`** (coincide 1:1 con el sitemap).
  - **Sin indexar:** **`51`** (3 motivos):
    - `Página alternativa con etiqueta canónica adecuada` (`Sitio web`): **`42`** (ej. `?prayer=coronilla`, `?misterio=gozosos`, variantes `http://`).
    - `Página con redirección` (`Sitio web`): **`7`** (6 variantes `http://` + `/santos/estudios-medicos-y-santo-oficio/` que redirige 301 a `/padre-pio/estudios-medicos-y-santo-oficio/`).
    - `Rastreada: actualmente sin indexar` (`Sistemas de Google`): **`2`** (`http://razonyasombro.com/LICENCIAS.md` y `https://razonyasombro.com/LICENCIAS.md`).
    - `Descubierta: actualmente sin indexar`: **`0`**.

#### Dispositivos en GSC (`20–26 dic` vs `13–19 dic 2026`)

| Dispositivo | Clics 7d | Impr 7d | Impr prev | Diff | Posición 7d | Posición prev |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Ordenador** | `0` | `110` | `34` | `+76` | `62,5` | `56,8` |
| **Móviles** | `0` | `17` | `0` | `+17` | **`9,2`** | `0` |
| **Tableta** | — | `0` | `0` | `0` | — | — |

> **Lectura cuidadosa:** La posición media **`9,2` en Móviles** es un indicio muy positivo, pero con solo `17` impresiones en 7 días todavía es una muestra pequeña que debe confirmarse en las próximas 2–4 semanas antes de sacar conclusiones estructurales.

#### Países en GSC (`20–26 dic` vs `13–19 dic 2026` — Top 12 de 19)

| País | Impr 7d | Impr prev | Diff | Posición 7d | Posición prev |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Estados Unidos** | `28` | `7` | `+21` | `54,5` | `62,0` |
| **México** | `25` | `4` | `+21` | `63,4` | `78,8` |
| **Argentina** | `19` | `2` | `+17` | `53,7` | `64,0` |
| **España** | `13` | `11` | `+2` | `51,5` | `37,4` |
| **Ecuador** | `9` | `2` | `+7` | `59,4` | `59,5` |
| **Colombia** | `8` | `1` | `+7` | `49,4` | `78,0` |
| **Reino Unido** | `6` | `0` | `+6` | `50,0` | `—` |
| **Perú** | `5` | `3` | `+2` | `56,0` | `53,7` |
| **Nicaragua / Venezuela / Panamá / Chile / Costa Rica** | `2` c/u | `0–2` | `+0 a +2` | `39,0–70,0` | — |

*(Además 1 impresión en Lituania pos 8, Francia pos 67, Australia pos 76 y Uruguay pos 84; Canadá y El Salvador bajaron de 1 a 0).*

---

### 3.2 Google Analytics 4 (`G-H1RZ545XS3` — Propiedad `420470819`)

| Métrica | 7d (`20–26 dic`) | Prev 7d (`13–19 dic`) | Variación | Últimos 28d (`30 nov–27 dic`) | Últimos 90d (`29 sept–27 dic`*) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Usuarios activos** | `16` | `5` | `+220 %` | `47` | `171` |
| **Usuarios nuevos** | `15` | `5` | `+200 %` | `44` | `171` |
| **Sesiones** | `16` | `7` | `+128,57 %` | `52` | `203` |
| **Sesiones con interacción** | `0` | `4` | `-100 %` | `13` | `45` |
| **Tasa de interacción** | `0 %` | `57,14 %` | `-100 %` | `25 %` | `22,17 %` |
| **Tiempo medio interacción / sesión** | `1 s` | `23 s` | `-95,38 %` | `1 min 46 s` | `1 min 04 s` |
| **Tiempo medio interacción / usuario** | `1 s` | `32 s` | `-96,7 %` | `1 min 57 s` | `1 min 16 s` |
| **Número de eventos** | `52` | `45` | `+15,56 %` | `249` | `907` |
| **Eventos clave (*Key events*)** | **`0,00`** | **`0,00`** | — | **`0,00`** | **`0,00`** |

*\*Los datos reales en GA4 comienzan el `dom 01 nov 2026` (`0` sesiones del `29 sept` al `31 oct`).*

#### Adquisición de tráfico — Grupo de canales (GA4)

| Canal | 7d vs prev (`20–26` vs `13–19 dic`) | Últimos 28d (`30 nov–27 dic`) | Últimos 90d (`29 sept–27 dic`) |
| :--- | :--- | :--- | :--- |
| **Direct** | `14` vs `4` ses \| `0` vs `1` int \| `0 s` vs `28 s` | `36` ses (`69,2 %`) \| `13,89 %` int \| `2m 14s` | `171` ses (`84,2 %`) \| `14,04 %` int \| `33 s` |
| **Organic Search** | `1` vs `2` ses \| `0` vs `2` int \| `0 s` vs `13 s` | `8` ses (`15,4 %`) \| **`75 %` int** \| `1m 21s` | `23` ses (`11,3 %`) \| **`82,61 %` int** \| **`5m 23s`** |
| **Organic Social** | `0` vs `0` | `4` ses (`7,7 %`) \| `25 %` int \| `1 s` | `4` ses (`2,0 %`) \| `25 %` int \| `1 s` |
| **Unassigned** | `1` vs `0` ses \| `4 s` | `3` ses (`5,8 %`) \| `0 %` int \| `1 s` | `3` ses (`1,5 %`) \| `0 %` int \| `1 s` |
| **Referral** | `0` vs `1` ses \| `0` vs `1` int \| `23 s` | `1` ses (`1,9 %`) \| `100 %` int \| `23 s` | `2` ses (`1,0 %`) \| `50 %` int \| `11 s` |

#### Fuentes / medios destacados (GA4 — Últimos 90 días)

| Fuente / Medio | Sesiones | Sesiones con interacción | Tasa interacción | Tiempo medio sesión | Eventos |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `(direct) / (none)` | `171` | `24` | `14,04 %` | `33 s` | `673` |
| **`google / organic`** | **`17`** | **`15`** | **`88,24 %`** | **`7 min 13 s`** | **`177`** |
| `(not set)` | `3` | `0` | `0 %` | `1 s` | `7` |
| `facebook.com / referral` | `3` | `1` | `33,33 %` | `2 s` | `10` |
| `bing / organic` | `2` | `0` | `0 %` | `1 s` | `7` |
| `rd.search.yahoo.com / referral` | `2` | `2` | `100 %` | `13 s` | `10` |
| `aocr.org / referral` | `1` | `1` | `100 %` | `23 s` | `5` |
| `duckduckgo / organic` | `1` | `1` | `100 %` | `33 s` | `5` |
| `pe.search.yahoo.com / referral` | `1` | `1` | `100 %` | `11 s` | `7` |
| `m.facebook.com / referral` | `1` | `0` | `0 %` | `0 s` | `3` |
| `dataindex.pro / referral` | `1` | `0` | `0 %` | `0 s` | `3` |

*(En los últimos 28 días, `google / organic` tuvo solo `2` sesiones —ambas con `100 %` de interacción y `4 min 50 s` medios—, `bing / organic` `2`, `duckduckgo / organic` `1`, Yahoo referrals `3`).*

#### Advertencia crítica sobre ruido automatizado / bots en `Direct`

El salto de sesiones de `7` a `16` en los últimos 7 días (`20–26 dic`) **no es crecimiento real de usuarios**: `14` de esas `16` sesiones entraron como `Direct` en `/` desde escritorio (`11` EE. UU., `2` Francia, `1` China) con **`0` sesiones con interacción y `0 s` de tiempo medio**. Lo mismo explica el pico aislado del **`lun 02 nov 2026`** (`78` sesiones `Direct` el día posterior al lanzamiento) y el repunte del **`vie 25 dic`** (`8` `Direct` + `1` `Organic Search`). Por el contrario, los pocos usuarios reales de Argentina (`4` sesiones con interacción, `37 min 25 s` en 28d — probablemente incluyendo pruebas del propio autor) y México (`2` sesiones con interacción, `4 min 50 s` en 28d; `12` sesiones con interacción y `29 min 47 s` en 90d) confirman que el contenido retiene cuando llega un lector humano.

#### Páginas de destino principales (GA4)

| Página de destino | 28d (`30 nov–27 dic`) | 90d (`29 sept–27 dic`) |
| :--- | :--- | :--- |
| `/` | `23` ses \| `6 s` | `92` ses \| `9 s` (inflado por `Direct`) |
| `/rosario` | `5` ses \| **`14 min 44 s`** | `59` ses \| **`2 min 35 s`** |
| `/ciencia-y-fe/virgen-de-guadalupe-tilma` | `5` ses \| **`1 min 10 s`** | `6` ses \| `59 s` |
| `/rosario/misterios-de-hoy` | `2` ses \| **`4 min 50 s`** | `5` ses \| **`7 min 48 s`** |
| `/ciencia-y-fe/sabana-santa-de-turin` | `1` ses \| `0 s` | `11` ses \| `0 s` |
| `/en/interactive-rosary` | — | `9` ses \| `0 s` |
| `/rosario/como-rezar` | `2` ses \| `0 s` | `2` ses \| `0 s` |
| `/rosario/misterios-dolorosos` | `2` ses \| `0 s` | `2` ses \| `0 s` |
| `/padre-pio/estudios-medicos-y-santo-oficio` | — | `1` ses \| **`3 min 58 s`** |
| `/milagros-eucaristicos/buenos-aires` | — | `1` ses \| **`1 min 54 s`** |
| `/en/divine-mercy-chaplet` | `1` ses \| `23 s` | `1` ses \| `23 s` |

#### Eventos registrados en GA4 (ninguno marcado como Evento Clave)

| Evento | 28d (usuarios) | 90d (usuarios) | ¿Evento clave? |
| :--- | ---: | ---: | :---: |
| `page_view` | `62` (`46`) | `245` (`170`) | No |
| `session_start` | `51` (`46`) | `203` (`170`) | No |
| `first_visit` | `44` (`44`) | `171` (`170`) | No |
| `user_engagement` | `27` (`19`) | `74` (`36`) | No |
| `scroll` | `24` (`12`) | `121` (`32`) | No |
| `reading_depth` *(nuevo 8 dic)* | `9` (`6`) | `9` (`6`) | No |
| `rosary_mystery_select` | `9` (`3`) | `21` (`4`) | No |
| `rosary_decade_progress` | `7` (`2`) | `22` (`3`) | No |
| `rosary_decade_jump` | `5` (`1`) | `5` (`1`) | No |
| `rosary_start` | `5` (`3`) | `17` (`4`) | No |
| `rosary_nav_click` | `3` (`2`) | `12` (`4`) | No |
| `click` | `1` (`1`) | `2` (`2`) | No |
| `prayer_type_switch` | `1` (`1`) | `1` (`1`) | No |
| `rosary_complete` | `1` (`1`) | `4` (`2`) | No |

#### Dispositivos en GA4

- **7d (`20–26 dic`) vs prev (`13–19 dic`):** `desktop` `13` vs `4` usuarios activos (`0` vs `4` sesiones con interacción, `1 s` vs `40 s`); `mobile` `3` vs `1` usuarios activos (`0` vs `0` sesiones con interacción).
- **28d (`30 nov–27 dic`):** `desktop` `36` activos (`76,6 %`, `20,51 %` int, `21 s`); `mobile` `11` activos (`23,4 %`, **`38,46 %` int, `7 min 11 s`**).
- **90d (`29 sept–27 dic`):** `mobile` `93` activos (`54,39 %`, `22,41 %` int, `1 min 31 s`); `desktop` `78` activos (`45,61 %`, `21,84 %` int, `59 s`).

#### Diagnóstico de embudo: ¿Dónde está realmente el cuello de botella?

| Capa del embudo | Estado | Conclusión basada en datos |
| :--- | :---: | :--- |
| **Indexación** | ✅ Sano | 52/52 URLs indexadas, 0 acciones manuales, sitemap al día. |
| **Posicionamiento (Visibilidad)** | 🔴 **Cuello de botella principal** | Posición media `53,6` (28d) / `55,4` (7d). Solo un puñado de páginas de nicho entra al Top 10–20. |
| **CTR** | 🟠 Secundario (latente) | Aún no evaluable masivamente por falta de impresiones en Top 10, **pero** en las páginas que sí asoman al Top 6–25 los títulos truncados en `BaseHead.astro` restan relevancia y clics. |
| **Experiencia de usuario / Retención** | ✅ Muy buena | `google / organic` logra `88,24 %` de interacción y `7 min 13 s` de permanencia media (90d). No es un problema de UX ni de contenido de baja calidad. |
| **Medición / Conversión** | 🟠 Incompleta | `0` eventos clave marcados en GA4 impiden optimizar qué contenidos producen rezos completados (`rosary_complete`) o apoyo (`donation_click`). |

---

## 4. Análisis Detallado de Consultas y Páginas (GSC)

> **Rigor muestral:** GSC anonimiza las consultas exactas de los `13` clics históricos (las 83 filas mostradas en 7d y el Top 15 en 90d muestran `0` clics). Además, una consulta con `1` o `2` impresiones **no constituye tendencia consolidada** y se separa explícitamente de las señales con volumen (`≥ 10–15` impresiones en 90d).

### 4.1 Páginas ganando visibilidad vs. perdiendo visibilidad (`20–26 dic` vs `13–19 dic`)

**Ganando impresiones (WoW):**
- `/rosario/misterios-de-hoy/`: `7 → 35` impr (`+28`), pero posición empeoró `45,1 → 59,9` (aparece ahora en más búsquedas genéricas de mayor dificultad).
- `/rosario/como-rezar/`: `0 → 16` impr (`+16`), pos `68,5` (nueva entrada tras despliegue del clúster).
- `/ciencia-y-fe/virgen-de-guadalupe-tilma/`: `0 → 7` impr (`+7`), pos `49,1` (en 90d tiene `39` impr y pos **`17,8`**).
- `/virgen-de-fatima/milagro-del-sol/`: `1 → 7` impr (`+6`), pos mejoró `62,0 → 48,9`.
- `/santos/carlo-acutis/`: `0 → 5` impr (`+5`), pos `23,4` (en consulta `carlo acutis` llegó a pos `7` con `2` impr — muestra inicial).
- `/divina-misericordia/hora-de-la-misericordia/`: `0 → 4` impr (`+4`), pos `34,3`.
- `/milagros-eucaristicos/lanciano/`: `0 → 4` impr (`+4`), pos `69,8`.
- `/padre-pio/estudios-medicos-y-santo-oficio/`: `0 → 3` impr (`+3`), pos **`9,7`**.

**Perdiendo visibilidad o desapareciendo temporalmente en 7d:**
- `/milagros-eucaristicos/` (hub): `5 → 0` impr (`-5`, antes pos **`6,2`** por la consulta **`frederick zugibe`** que bajó de `5 → 0` impr). En 90d conserva `27` impr (pos `6,1`).
- `/rosario/misterios-dolorosos/`: `19 → 21` impr (`+2`, pos mejoró `72,6 → 68,9`), aunque consultas exactas como `misterios dolorosos` (`3 → 0`) y `misterios dolorosos del rosario` (`2 → 0`) desaparecieron en la ventana 7d mientras subieron variantes *long-tail* (`segundo misterio doloroso`, `tercer misterio doloroso`, `cuarto misterio doloroso` bajó de `77 → 63,5`).
- Nota sobre `/apoyar/`: apareció con `4` impr en 7d (pos `75,3`) — verificar que no compita por consultas informacionales ni robe foco en enlazado interno (`70` enlaces entrantes).

### 4.2 Oportunidades en posiciones 5 a 20 (y Top 25)

**A. Señales consolidadas en 90 días (prioridad real):**

| Página / Consulta | Clics 90d | Impr 90d | CTR 90d | Posición media 90d | Diagnóstico |
| :--- | ---: | ---: | ---: | ---: | :--- |
| Consulta: `frederick zugibe` | `0` | `24` | `0 %` | **`5,9`** | Oportunidad inmediata de CTR y atribución: debe reforzar la mención del Dr. Zugibe tanto en `/milagros-eucaristicos/buenos-aires/` como en el hub `/milagros-eucaristicos/`. |
| `/milagros-eucaristicos/` | `0` | `27` | `0 %` | **`6,1`** | Posición de primera página sin clics. `395` palabras (fino) y title de 60 chars exactos. |
| `/milagros-eucaristicos/buenos-aires/` | **`3`** | `49` | **`6,1 %`** | **`8,0`** | Mejor activo de Ciencia y Fe en 90d. En 7d llegó a pos `6,0` (`2` impr). Solo `7` enlaces internos. |
| Consulta: `wonder and reason` | `0` | `9` | `0 %` | **`7,9`** | Marca en inglés diluida porque `/en/` lleva `<title>Reason & Wonder | Razón y Asombro</title>`. |
| `/ciencia-y-fe/lourdes-bureau-medical/` | `0` | `25` | `0 %` | **`9,8`** | En primera página con `0` clics y apenas **`2` enlaces internos**. Título recorta el gancho científico. |
| `/milagros-eucaristicos/sokolka/` | `0` | `23` | `0 %` | **`10,8`** | Al borde del Top 10. Sin mención del año `2008` / estudio histológico en `<title>`. |
| `/padre-pio/estudios-medicos-y-santo-oficio/` | `1` | `40` | `2,5 %` | **`11,7`** | En 7d marca pos **`9,7`**. Solo **`3` enlaces internos**. |
| `/ciencia-y-fe/virgen-de-guadalupe-tilma/` | `0` | `39` | `0 %` | **`17,8`** | Artículo excelente (`2.108` palabras) pero solo **`2` enlaces internos** en todo el sitio. |
| `/divina-misericordia/fiesta-de-la-misericordia/` | `0` | `2` (7d) | `0 %` | `21,0` | Muestra pequeña aún; seguir evolución en enero–marzo (rumbo a Pascua). |

**B. Señales tempranas de muestra pequeña (1–2 impresiones en 7d — monitorear, NO asumir tendencia):**
- `/en/shroud-of-turin/` (`2` impr, pos **`5,5`**) y consulta `q tipo de sangre es` (`1` impr, pos `2`).
- `/santos/carlo-acutis/` (`carlo acutis` `2` impr, pos `7`; `carlos acutis` `1` impr, pos `7`).
- `/biblia/salmo-91-oracion-de-proteccion/` (`salmo 91 de protección completo` `1` impr, pos `6`; en prev 7d estaba en pos `70,5` con `2` impr).

### 4.3 Consultas con mayor volumen (90 días, `0` clics)

| Consulta (90d) | Impr 90d | Posición 90d | Intención | Problema principal |
| :--- | ---: | ---: | :--- | :--- |
| `misterios dolorosos` | `38` | `65,7` | Devocional / Rápida | Autoridad externa muy alta + falta diferenciación en `<title>`/`H1`. |
| `misterios de hoy` | `32` | `26,7` | Diaria / Transaccional | Más cerca de Top 20; gran potencial con FAQ/respuesta directa arriba. |
| `misterios dolorosos del santo rosario` | `28` | `46,0` | Devocional | Compite con `/rosario/misterios-de-hoy/` y `/rosario/`. |
| `frederick zugibe` | `24` | **`5,9`** | Investigación / Científica | **Oportunidad #1 de CTR rápido** (ya en Top 6). |
| `santo rosario misterios dolorosos` | `15` | `52,5` | Devocional | Alta competencia de dominios DR 80+. |
| `misterios hoy` | `14` | `21,8` | Diaria | Casi Top 20; reforzar `meta description` y respuesta instantánea. |
| `el sermon de la montaña` | `14` | `33,9` | Bíblica / Estudio | Oportunidad media; artículo tiene `1.608` palabras y `6` enlaces internos. |
| `misterios del rosario de hoy` | `14` | `45,0` | Diaria | Similar a `misterios de hoy`. |
| `misterios gloriosos` / `gozosos` / `luminosos` | `13` / `11` / `10` | `74,2` / `68,7` / `67,0` | Devocional | Aún muy atrás por autoridad del dominio. |

### 4.4 Nuevas consultas asociadas en los últimos 7 días

Google comenzó a asociar el sitio a **69 consultas** en la semana `20–26 dic` (frente a solo ~15 en la semana previa), abriendo 5 frentes nuevos:
1. **Cómo rezar el Rosario:** `como se reza` (`4` impr, pos `85,5`), `pasos para rezar`, `como rezar`, `como se debe rezar el rosario`, `con que se reza el rosario`.
2. **Divina Misericordia:** `fiesta de la misericordia` (`2` impr, pos `21`), `hora de la misericordia` (`2`, pos `30,5`), `la hora de la misericordia` (`2`, pos `38`).
3. **Virgen de Guadalupe:** `ayate de la virgen` (`2`, pos `50,5`), `que es tilma` (`2`, pos `61,5`), `que es la tilma` (`1`, pos `64`).
4. **Fátima y Ciencia y Fe:** `milagro del sol fátima` (`2`, pos `59,5`), `tormenta de fatima 1938` (`1`, pos `79`), `sabana santa carbono 14` (`1`, pos `71`), `lourdes medical` (`1`, pos `69`).
5. **Inglés:** `st faustina rosary` (`1`, pos `33`), `how to pray a rosary` (`1`, pos `76`).

### 4.5 Canibalización detectada y riesgo de solapamiento

1. **`/biblia/el-misterio-del-sufrimiento-en-la-biblia/` vs. `/biblia/esperanza-ante-el-sufrimiento/`:** Ambos abordan *"el sufrimiento"* en la Biblia y carecen de diferenciación clara de intención en títulos/interlinking. El primero debería ser claramente **exégesis/teología (*Job, la Cruz y Salvifici Doloris*)** y el segundo **selección práctica de versículos bíblicos para consuelo y oración**.
2. **Clúster Rosario (`/rosario/`, `/rosario/misterios-de-hoy/`, `/rosario/misterios-dolorosos/`):** Es natural que coexistan, pero se solapan en consultas como *"misterios del rosario de hoy"* y *"misterios dolorosos"*. Falta jerarquía explícita en *anchor text* interno y en `<title>`: `/rosario/` = herramienta interactiva; `/rosario/misterios-de-hoy/` = asignación litúrgica diaria (*¿qué toca hoy lunes–domingo?*); `/rosario/misterios-dolorosos/` = meditación bíblica profunda de **martes y viernes**.
3. **Consulta `frederick zugibe` (`24` impr en `/milagros-eucaristicos/` vs. `/milagros-eucaristicos/buenos-aires/`):** Google está posicionando el **hub** (`/milagros-eucaristicos/`, pos `6,1`) para el perito del caso específico de Buenos Aires (`buenos-aires/`), que es el artículo detallado con las fuentes primarias. Hay que reforzar el enlace contextual con *anchor text* exacto *"Dr. Frederic Zugibe"* desde el hub hacia el expediente de Buenos Aires.

### 4.6 Oportunidades de posicionamiento internacional

Los datos de GSC confirman que **el público ya es genuinamente internacional** (Argentina representa apenas el **`15,0 %`** de las impresiones de 7d — `19` de `127`):
- **EE. UU. (`28` impr, `22 %`) + México (`25` impr, `20 %`)** juntos superan el `41 %` de la visibilidad semanal. España (`13`), Ecuador (`9`), Colombia (`8`), Reino Unido (`6`) y Perú (`5`) completan el núcleo.
- **Implicación editorial:** Usar español neutro (no modismos locales ni horarios exclusivamente argentinos sin zona horaria, p. ej. *"15:00 hs"* en La Hora de la Misericordia), priorizar temas de altísimo peso en **México y EE. UU. hispano** (*Virgen de Guadalupe*, *Salmo 91*, *Cómo rezar el Rosario*, *Divina Misericordia*, *Carlo Acutis*), y **corregir las 5 páginas en inglés existentes antes de crear nuevas** (EE. UU. y Reino Unido ya suman `34` impresiones en 7d).

---

## 5. Auditoría Técnica Verificada (52 URLs en vivo + Repo `andrescarrizo1/sitio-catolico`)

### 5.1 Buenas prácticas verificadas (CONSERVAR)

- **52/52 URLs del sitemap responden `HTTP 200 OK`**, con meta `robots="index, follow"` y `<link rel="canonical">` autorreferente exacta.
- **Canonicalización de borde correcta** en `src/worker.ts`: `http://`, `www.`, y URLs sin barra final (`/rosario`) ejecutan redirecciones `301` limpias hacia `https://razonyasombro.com/.../`. La ruta inexistente devuelve **`404` estricto** con `X-Robots-Tag: noindex, follow`.
- **Optimización de imágenes en producción:** Aunque en `src/assets/` hay fuentes de hasta `555,8 KB` (`buenos-aires-parroquia-santa-maria.jpg`), Astro las sirve compiladas como **`.webp` responsivos** (`/_astro/*.webp`), todas con `alt` no vacío y atributos `width`/`height` definidos (`0` faltantes en las 52 URLs).
- **Fuentes y Core Web Vitals (arquitectura):** Tipografías WOFF2 auto-hospedadas (`Plus Jakarta Sans`, `Cinzel`, `Lora`) con `<link rel="preload">` y `font-display: swap` inline; `Cache-Control` inmutable en `_astro` y fuentes. *(Sin datos CrUX de campo aún por bajo volumen de sesiones en Chrome).*
- **Semántica HTML:** `1` único `<h1>` por página (`0` páginas sin `<h1>` o con `<h1>` duplicado), `0` saltos de jerarquía de encabezados (`H1→H3`, etc.).
- **Internacionalización `hreflang`:** Reciprocidad correcta (`es`, `en`, `x-default`) en los 5 pares bilingües (`/`, `/rosario/`, `/rosario/como-rezar/`, `/rosario/coronilla-divina-misericordia/`, `/ciencia-y-fe/sabana-santa-de-turin/`).
- **Analítica:** Snippet GA4 (`G-H1RZ545XS3`) presente en **52/52 URLs** y libre de PII. `0` errores de sintaxis JSON-LD.

### 5.2 Problemas técnicos verificados (NO inventados)

| ID | Severidad | Problema verificado | Archivo fuente / Evidencia exacta |
| :---: | :---: | :--- | :--- |
| **T1** | 🔴 **Crítica** | **Recorte agresivo y marca fija en `<title>`:** `BaseHead.astro` trunca todo título a `≤ 41` caracteres y concatena siempre `| Razón y Asombro`. Elimina palabras clave críticas en ES (`/virgen-de-fatima/milagro-del-sol/` → `"El Milagro del Sol \| Razón y Asombro"` sin *"Fátima"*; `/ciencia-y-fe/sabana-santa-de-turin/` sin *"STURP / Carbono 14"*; `/santos/carlo-acutis/` solo `34` chars) y pone **marca en español en las 5 URLs `/en/*`** (`/en/` → `"Reason & Wonder \| Razón y Asombro"`). | `src/components/global/BaseHead.astro` líneas `31–116` y `168` (`og:site_name`). |
| **T2** | 🟠 **Alta** | **JSON-LD duplicado y defectos de Schema / Breadcrumbs EN:** `/en/` emite `Organization` y `WebSite` dos veces (propio `@graph` + global); `Breadcrumbs.astro` hardcodea `"Inicio"` (`href="/"`) y `aria-label="Miga de pan"` en páginas inglesas; `/en/shroud-of-turin/` omite `item` en el paso #2 de `BreadcrumbList`; `Article.publisher.logo.url` usa `/favicon.svg` (SVG no está soportado por Google como logo de rich result en `Article`). | `src/pages/en/index.astro` (L13–36), `src/components/global/Breadcrumbs.astro` (L14–38), `src/pages/en/shroud-of-turin.astro` (L35–58), `src/pages/rosario/misterios-dolorosos.astro` (L37–41). |
| **T3** | 🟠 **Alta** | **Error de renderizado Markdown en producción:** Asteriscos literales visibles en `<h1>` (`...y la Cruz a *Salvifici Doloris*`) y `<h2>` (`5. La síntesis de *Salvifici Doloris* (1984)`). | `src/pages/biblia/el-misterio-del-sufrimiento-en-la-biblia.astro` L94 y L197 (verificado en HTML en vivo). |
| **T4** | 🟠 **Alta** | **9 enlaces internos con parámetros de consulta + `LICENCIAS.md` indexable:** Enlaces como `/rosario/?misterio=dolorosos` y `/en/interactive-rosary/?prayer=coronilla` generan rastreos redundantes (contribuyen a las `42` URLs *"alternativas con canonical"* en GSC). Además, `public/LICENCIAS.md` responde `200 OK` sin `X-Robots-Tag: noindex`, es enlazado desde `/metodologia/`, y es el **100 % de las URLs** bajo *"Rastreadas: actualmente sin indexar"* (`2` URLs). | `src/pages/rosario/misterios-*.astro`, `/en/divine-mercy-chaplet/`, `/metodologia/` y `public/LICENCIAS.md`. |
| **T5** | 🔴 **Crítica** | **Asimetría severa de enlazado interno:** Páginas estratégicas reciben muy pocos enlaces internos (`virgen-de-guadalupe-tilma`: **`2`**, `lourdes-bureau-medical`: **`2`**, `criterios-vaticano`: **`2`**, `padre-pio/`: **`2`**, `padre-pio/estudios-medicos`: **`3`**, `milagro-del-sol`: **`3`**, `buen-samaritano`: `3`, `hijo-prodigo`: `3`, `esperanza-ante-el-sufrimiento`: `4`, `salmo-91`: **`5`**, `carlo-acutis`: **`5`**) frente a páginas utilitarias (`/licencia/`: **`102`**, `/apoyar/`: **`70`**, `/contacto/`: **`56`**, `/acerca/`: `51`). | Rastreo de grafo interno de las 52 URLs de producción. |
| **T6** | 🟠 **Alta** | **Contenido fino (*thin content*) en páginas clave y hubs:** `/rosario/como-rezar/` tiene solo `496` palabras (no incluye el texto completo de las oraciones ni letanías); `/santos/` `226`, `/en/` `232`, `/padre-pio/` `300`, `/virgen-de-fatima/` `314`, `/jesus/` `351`, `/milagros-eucaristicos/` `395`. | Conteo de texto dentro de `<main>` en las 52 URLs en vivo. |
| **T7** | 🟡 **Media** | **Solapamiento / canibalización editorial:** Dos artículos de sufrimiento en `/biblia/` sin diferenciación nítida de intención; `frederick zugibe` posiciona en el hub `/milagros-eucaristicos/` en vez del expediente `/milagros-eucaristicos/buenos-aires/`. | GSC 90d + inspección de `<title>`/`<h1>`. |
| **T8** | 🟡 **Media** | **`og:locale:alternate` innecesario y `og:image` genérico en 24 páginas:** `BaseHead.astro` emite `og:locale:alternate` incluso en las 47 páginas monolingües sin equivalente en otro idioma. Además, `24/52` páginas usan `og-default.jpg`, incluyendo `/en/shroud-of-turin/` (que además usa `og-default.jpg` en `Article.image` pese a existir `sabana-santa-completa.jpg`). | `src/components/global/BaseHead.astro` L167, `src/pages/en/shroud-of-turin.astro` L23. |
| **T9** | 🟠 **Alta** | **Higiene de GA4 deficiente:** Propiedad nombrada `"la libertad avnazando"`, `0` *Key Events* configurados (impide medir `rosary_start`, `rosary_complete`, `reading_depth`, `donation_click`), falta exclusión de tráfico interno del autor y falta de segmento para separar tráfico humano de bots `Direct`. | Inspección en vivo de GA4 (`420470819`). |
| **T10** | 🔴 **Crítica** | **Autoridad externa mínima y desfase de workspace local:** Solo `1` referido editorial externo real en 90d (`aocr.org`) y presencia prácticamente nula en búsquedas de marca/citas externas; el workspace local del equipo no está sincronizado con `andrescarrizo1/sitio-catolico`. | GA4 90d + `search_web` de marca + `git` local. |

*Verificación adicional sobre `/parroquias/` y `/embed/rosario/`:* Ambas responden `200 OK` y están correctamente excluidas del sitemap en `astro.config.mjs`. `public/images/` conserva `jesus-misericordioso-kazimirowski.jpg` (`158,2 KB`) y `rosario-manos-devocion.jpg` (`120,3 KB`) usados para `og:image` (correcto para compartir en redes, aunque convendría validar que en el render del DOM se use siempre la versión optimizada `.webp` de `src/assets/`).

---

## 6. Auditoría Editorial y Competitiva

### 6.1 Competidores verificados en SERPs y patrón ganador

| Competidor en SERP | Fortalezas observables | Qué intención cubren mejor | Brecha que podemos aprovechar |
| :--- | :--- | :--- | :--- |
| **`vatican.va`**, **`dominicos.org`**, **`opusdei.org`** | Autoridad institucional altísima, respaldo canónico oficial. | Definiciones doctrinales y textos litúrgicos oficiales. | Diseño antiguo, poca interactividad móvil y poca síntesis divulgativa moderna. |
| **`catholic.net`**, **`desdelafe.mx`** | Enorme inventario histórico, tráfico recurrente diario y comunidad. | Consultas diarias (*misterios de hoy*, santoral, noticias) y guías extensas. | Sobrecarga visual/publicidad o falta de contraste científico riguroso en expedientes. |
| **`hallow.com`** | UX moderna, app móvil, audio guiado, fuerte dominio en ES y EN. | Hábito diario de oración, principiantes y devocionales guiados. | Enfoque de app paga/registro; nosotros ofrecemos herramienta web PWA gratuita y sin anuncios. |
| **`comorezarelrosario.com`**, **`santafaustina.es`**, **`miracolieucaristici.org`** | Especialización exacta por nicho y textos completos listos para rezar. | Intención práctica paso a paso (*oraciones íntegras, orden exacto, letanías*). | Diseño básico o textos sin curación editorial / bibliografía científica actualizada. |
| **`wikipedia.org` / prensa generalista** (`eldebate.com`, `perfil.com`, `www.gob.mx`) | Alta autoridad y enfoque escéptico/informativo en temas de ciencia y fe. | Búsquedas de investigación (*Sábana Santa C14*, *Tilma*, *Milagro del Sol*). | Suelen quedar incompletos teológicamente o reproducen resúmenes superficiales. |

### 6.2 Evaluación de los 10 ejes temáticos de Razón y Asombro

| Eje temático | Estado actual | Posición / Señal GSC | Veredicto estratégico |
| :--- | :--- | :--- | :--- |
| **Milagros eucarísticos** (Buenos Aires, Lanciano, Sokółka, Legnica) | Excelente rigor (`1.060–1.573` palabras); hub fino (`395`). | Buenos Aires pos **`8,0`** (`3` clics); Hub pos **`6,1`** (`frederick zugibe` pos **`5,9`**); Sokółka pos **`10,8`**. | **PRIORIDAD #1.** Mayor ventaja diferencial y cercanía real al Top 3–5. |
| **Sábana Santa de Turín** (ES + EN) | Fuerte (`1.974` ES / `1.319` EN), pero `<title>` truncado y `og:image` genérico en EN. | EN pos **`5,5`** (muestra pequeña); ES pos `27,9` (`1` clic). | **PRIORIDAD #1.** Restaurar keywords STURP/C14 y completar imagen/breadcrumbs EN. |
| **Padre Pío (estigmas / peritajes)** | Expediente sólido (`1.669` palabras); hub fino (`300`); solo `3` enlaces internos. | `1` clic, `40` impr, pos **`11,7`** (`9,7` en 7d). | **PRIORIDAD #1.** Candidato inmediato a Top 5 con más enlazado interno y mejor `<title>`. |
| **Virgen de Guadalupe (Tilma)** | Muy sólido (`2.108` palabras), pero **solo `2` enlaces internos**. | `39` impr, pos **`17,8`**; nuevas consultas de ayate/tilma. | **PRIORIDAD #1** (especialmente México y EE. UU. hispano). |
| **Lourdes (Bureau Médical)** | Muy sólido (`1.745` palabras), pero **solo `2` enlaces internos**. | `25` impr, pos **`9,8`** (`0` clics). | **PRIORIDAD #1.** Ya está en página 1; optimizar CTR + enlazado interno. |
| **Virgen de Fátima (Milagro del Sol)** | Bueno (`1.395` palabras), hub fino (`314`), **sin *"Fátima"* en `<title>`**, solo `3` enlaces internos. | `37` impr, pos `34,3` (mejorando en 7d: `62 → 48,9`). | **ALTA.** Recuperar palabra clave *"Fátima (1917)"* en `<title>` y enlazar desde Rosario. |
| **Santos y testimonios** (Carlo Acutis, Faustina) | Acutis (`1.217` pal, `5` enlaces, `<title>` `34` chars); Faustina (`1.280` pal). | Acutis pos `7` (muestra pequeña, `5` impr 7d); Faustina pos `79,7`. | **ALTA** para Carlo Acutis (interés altísimo por canonización y vínculo con milagros eucarísticos). |
| **Salmos y oraciones** (Salmo 91, Salmo 23) | Sólidos (`1.500` / `1.321` pal), `5–6` enlaces internos. | Salmo 91 tocó pos **`6`** (`1` impr 7d). | **MEDIA-ALTA.** Añadir audio/oración final y versión descargable imprimible. |
| **Divina Misericordia** (Hub, Fiesta, Hora, Coronilla) | Bien estructurado (`1.160–1.404` pal), estacional (pico en Pascua). | `fiesta` pos `21`, `hora` pos `30,5–38` (7d). | **MEDIA.** Preparar en enero–febrero para el pico litúrgico de Pascua (2027). |
| **Rosario (Cómo rezar, Misterios de hoy, Dolorosos)** | **Mayor volumen de impresiones (`184` + `234`)**, pero compite con DR 80–95 y `/como-rezar/` tiene solo `496` palabras. | Dolorosos pos `60,3`; Misterios de hoy pos `33,7` (90d) / `59,9` (7d); Cómo rezar pos `68,5`. | **ALTA (enfoque retención + long-tail).** Ampliar `/como-rezar/` con oraciones completas y usar `/embed/rosario/` para ganar backlinks. |

### 6.3 Qué contenidos SÍ merece la pena crear después (no ahora) vs. qué NO publicar

- **Primero:** NO publicar artículos nuevos por publicar durante las próximas 3–4 semanas. La prioridad absoluta es **recuperar y potenciar las 52 páginas existentes**.
- **Nuevos contenidos que SÍ tendrían sentido tras consolidar la base (mes 2+):**
  1. *Milagro Eucarístico de Tixtla (México, 2006)* — completa el clúster eucarístico atacando el mercado #2 del sitio (México + EE. UU. hispano) con el mismo rigor forense.
  2. *Grupo sanguíneo AB en milagros eucarísticos y la Sábana Santa: qué dicen los estudios y qué es mito* — pieza puente de altísimo valor diferencial que enlaza Buenos Aires, Lanciano, Sokółka y Turín.
  3. *Oraciones completas del Santo Rosario y Letanías Lauretanas (texto imprimible)* — o integrado directamente dentro de `/rosario/como-rezar/` para no canibalizar.
- **Qué NO publicar ahora:**
  - Noticias coyunturales sin búsqueda perenne.
  - Más artículos devocionales genéricos de baja diferenciación (*"oración de la mañana"*, *"frases de santos"*).
  - Expansión de nuevas páginas en `/en/` hasta que las 5 actuales generen clics orgánicos consistentes tras corregir su branding y Schema.

---

## 7. Priorización de Acciones — Top 10 Oportunidades SEO

| # | Prioridad | Acción | Impacto SEO | Evidencia | Dificultad | Tiempo |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| **1** | 🔴 **Crítica** | Desbloquear y optimizar `<title>` y `meta description` en `BaseHead.astro` (restaurar keywords eliminadas y marca EN) | Muy alto | Alta (52 URLs + GSC) | Baja | 2–3 h |
| **2** | 🔴 **Crítica** | Reequilibrar el enlazado interno contextual hacia las 8 páginas Top 6–25 con solo 2–5 enlaces | Muy alto | Alta (grafo 52 URLs + GSC) | Baja | 3–4 h |
| **3** | 🔴 **Crítica** | Plan de autoridad externa: primeros 15–25 backlinks pastorales/editoriales vía `/embed/rosario/` y expedientes científicos | Muy alto | Alta (1 referido en 90d) | Media-Alta | Continuo (30d+) |
| **4** | 🟠 **Alta** | Ampliar `/rosario/como-rezar/` (`496 → >1.400` palabras) con oraciones íntegras, guía visual y FAQs | Alto | Alta (16 impr nuevas 7d + SERPs) | Baja-Media | 3–4 h |
| **5** | 🟠 **Alta** | Corregir SEO internacional `/en/*`: marca `Reason & Wonder`, JSON-LD duplicado, `Breadcrumbs` EN, `og:image` real en Shroud y `og:locale:alternate` | Alto | Alta (verificado en HTML vivo) | Baja | 2 h |
| **6** | 🟠 **Alta** | Higiene analítica en GA4: marcar Key Events, renombrar propiedad, excluir tráfico interno y filtrar bots `Direct` | Medio-Alto (decisión) | Alta (GA4 90d/28d/7d) | Baja | 1 h |
| **7** | 🟠 **Alta** | Correcciones técnicas puntuales: quitar `*` en `<h1>`/`<h2>`, logo PNG en `Article`, limpiar enlaces `?misterio=`/`?prayer=` y `noindex` en `LICENCIAS.md` | Medio-Alto | Alta (verificado en vivo y GSC) | Baja | 1–2 h |
| **8** | 🟡 **Media** | Resolver canibalización en `/biblia/` (sufrimiento) y afinar *anchor text* entre `/rosario/`, `/misterios-de-hoy/`, `/misterios-dolorosos/` y hub eucarístico | Medio | Media-Alta (GSC 90d) | Baja | 2 h |
| **9** | 🟡 **Media** | Enriquecer hubs finos (`/padre-pio/`, `/virgen-de-fatima/`, `/santos/`, `/milagros-eucaristicos/`) + `og:image` propios en las 24 páginas restantes | Medio | Alta (conteo palabras + OG) | Media | 4–6 h |
| **10** | 🟡 **Media** | Sincronizar workspace local con `andrescarrizo1/sitio-catolico` y conectar MCP/Adspirer de solo lectura para GSC/GA4 | Medio (operativo) | Alta (verificado) | Baja | 1 h |

### Detalle obligatorio por cada una de las 10 acciones

#### 1. Optimizar `<title>` y `meta description` en `BaseHead.astro`
1. **Problema detectado:** `BaseHead.astro` trunca títulos a `≤ 41` caracteres y fija `siteBrand = 'Razón y Asombro'`, suprimiendo términos de búsqueda clave y dejando marca española en inglés.
2. **Evidencia concreta:** `/virgen-de-fatima/milagro-del-sol/` renderiza `"El Milagro del Sol | Razón y Asombro"` (sin *"Fátima"*); `/ciencia-y-fe/sabana-santa-de-turin/` pierde *"STURP / Carbono 14"*; `/santos/carlo-acutis/` queda en `34` chars; las 5 páginas `/en/*` terminan en `| Razón y Asombro`.
3. **URL afectada:** `src/components/global/BaseHead.astro` + páginas Top 6–25 (`buenos-aires`, `estudios-medicos`, `lourdes`, `sokolka`, `virgen-de-guadalupe-tilma`, `milagro-del-sol`, `sabana-santa-de-turin`, `carlo-acutis`, `salmo-91`, `/en/*`).
4. **Solución recomendada:** Ampliar el límite útil a `55–60` caracteres totales (`cleanTitle` dinámico respetando `lang`), usar `Reason & Wonder` cuando `lang === 'en'`, y redactar títulos explícitos orientados a intención + rigor (ej. `"Milagro del Sol en Fátima (1917): Testimonios | Razón y Asombro"`, `"Sábana Santa de Turín: STURP y Carbono 14 | Razón y Asombro"`, `"San Carlo Acutis: Biografía y Milagros | Razón y Asombro"`).
5. **Resultado esperado:** Mayor relevancia léxica y aumento de CTR en las páginas que ya aparecen en posiciones 5–25.
6. **Cómo mediremos si funcionó:** Comparativa de CTR e impresiones por URL en GSC a los 14 y 28 días posteriores al despliegue (meta inicial: primeros clics consistentes en `buenos-aires`, `lourdes`, `padre-pio` y `shroud-of-turin` EN).

#### 2. Reequilibrar el enlazado interno contextual
1. **Problema detectado:** Los artículos con mejor rendimiento en GSC tienen entre `2` y `5` enlaces internos, mientras páginas legales/administrativas tienen entre `56` y `102`.
2. **Evidencia concreta:** `virgen-de-guadalupe-tilma` (`2`), `lourdes-bureau-medical` (`2`), `criterios-vaticano` (`2`), `padre-pio/` (`2`), `padre-pio/estudios-medicos` (`3`), `milagro-del-sol` (`3`), `salmo-91` (`5`), `carlo-acutis` (`5`) vs. `/licencia/` (`102`), `/apoyar/` (`70`), `/contacto/` (`56`).
3. **URL afectada:** Home (`/`), `/rosario/`, `/milagros-eucaristicos/`, `/ciencia-y-fe/`, `/santos/`, `/divina-misericordia/` y sección *"Investigaciones relacionadas"* al final de artículos.
4. **Solución recomendada:** Añadir enlaces contextuales con *anchor text* descriptivo desde la Home y los hubs de mayor autoridad interna hacia esas 8 URLs (p. ej., desde `/milagros-eucaristicos/` hacia `buenos-aires/` usando *"Dr. Frederic Zugibe"* y hacia `carlo-acutis/`; desde `/rosario/` y `/misterios-dolorosos/` hacia `sabana-santa-de-turin/` y `milagro-del-sol/`).
5. **Resultado esperado:** Mejor distribución de PageRank interno hacia las URLs más próximas al Top 10 (objetivo: mínimo `8–12` enlaces internos contextuales en cada expediente clave).
6. **Cómo mediremos si funcionó:** Re-rastreo del grafo interno (0 expedientes clave con `< 6` enlaces) y evolución de posición media semanal en GSC para esas 8 URLs.

#### 3. Plan de adquisición de backlinks editoriales/pastorales (Off-Page)
1. **Problema detectado:** Un sitio de 2 meses sin enlaces entrantes reales no puede desplazar a dominios institucionales (DR 75–95) en consultas competitivas.
2. **Evidencia concreta:** En 90 días, GA4 registra solo `1` referido externo editorial real (`aocr.org`, `1` sesión); la búsqueda de marca `"razonyasombro.com"` en la web no arroja citas externas de terceros.
3. **URL afectada:** `/embed/rosario/`, `/parroquias/`, `/rosario/`, `/milagros-eucaristicos/buenos-aires/`, `/ciencia-y-fe/sabana-santa-de-turin/`.
4. **Solución recomendada:** Activar un plan ético de difusión (usando `docs/KIT_DISTRIBUCION_PARROQUIAS_Y_COMUNIDADES.md`): ofrecer el widget gratuito `/embed/rosario/` (sin anuncios, atribución limpia) a parroquias, colegios católicos y blogs hispanos (AR, MX, ES, CO, US), y compartir los expedientes documentales con fuentes primarias en comunidades católicas y directorios serios (sin compra de enlaces ni spam).
5. **Resultado esperado:** Primeros `10–25` dominios de referencia reales en 60–90 días y tráfico de referencia cualificado.
6. **Cómo mediremos si funcionó:** Informe *Enlaces* de GSC (dominios de referencia externos), sesiones `Referral` reales en GA4 y mejora progresiva de la posición media en consultas no-marca.

#### 4. Ampliar `/rosario/como-rezar/` con intención principiante completa
1. **Problema detectado:** La guía tiene contenido fino frente a los primeros resultados de Google y no incluye las oraciones íntegras para rezar desde la misma página.
2. **Evidencia concreta:** `496` palabras en `<main>` frente a competidores (`catholic.net`, `comorezarelrosario.com`, `hallow.com`) que muestran el texto completo del Credo, Padrenuestro, Avemaría, Gloria, Fátima, Salve Regina, Letanías y consejos prácticos. En 7d ya ganó `+16` impresiones (`0 → 16`, pos `68,5`).
3. **URL afectada:** `https://razonyasombro.com/rosario/como-rezar/`.
4. **Solución recomendada:** Expandir a `1.400–1.800` palabras con: tabla de días/misterios, textos completos y copiables de cada oración, esquema paso a paso sincronizado con `HowTo`, errores frecuentes de principiantes, Letanías Lauretanas y enlace destacado al Rosario Interactivo y a las 4 páginas de misterios.
5. **Resultado esperado:** Mejor satisfacción de intención, mayor tiempo en página y ascenso hacia Top 20–30 en consultas *"como rezar el rosario"* y *long-tail*.
6. **Cómo mediremos si funcionó:** Posición media e impresiones en GSC para el grupo de consultas `como rezar*` + interacciones `rosary_nav_click` desde esa URL en GA4.

#### 5. Corregir SEO internacional y Schema en `/en/*`
1. **Problema detectado:** Inconsistencias técnicas en las 5 URLs en inglés envían señales mixtas de idioma/marca a Google.
2. **Evidencia concreta:** `BaseHead.astro` pone `| Razón y Asombro` y `og:site_name="Razón y Asombro"` en inglés; `/en/` duplica `Organization` y `WebSite`; `Breadcrumbs.astro` imprime `"Inicio"` → `/` en inglés; `/en/shroud-of-turin/` omite `item` en miga #2 y usa `og-default.jpg`; `og:locale:alternate` se emite en 47 páginas monolingües.
3. **URL afectada:** `/en/`, `/en/interactive-rosary/`, `/en/rosary/how-to-pray/`, `/en/divine-mercy-chaplet/`, `/en/shroud-of-turin/` + `BaseHead.astro` + `Breadcrumbs.astro`.
4. **Solución recomendada:** Pasar prop `lang` a `Breadcrumbs.astro` (`Home` → `/en/`), eliminar el bloque JSON-LD duplicado en `/en/index.astro`, usar `Reason & Wonder` para `lang === 'en'`, asignar `sabana-santa-completa.jpg` como `og:image`/`Article.image` en `/en/shroud-of-turin/`, y renderizar `og:locale:alternate` solo cuando existan `alternateLinks` con otro idioma.
5. **Resultado esperado:** Señales limpias ES/EN, sin errores de validación en Rich Results Test y mejor CTR para `wonder and reason` y `shroud of turin`.
6. **Cómo mediremos si funcionó:** Validación con Google Rich Results Test (`0` duplicados / `0` avisos de `BreadcrumbList`) y evolución de clics/posición en `/en/*` en GSC.

#### 6. Higiene analítica y Eventos Clave en GA4
1. **Problema detectado:** No hay *Key Events* configurados, el nombre de la propiedad induce a error (`"la libertad avnazando"`) y el ruido de bots en `Direct` distorsiona los promedios de retención semanal.
2. **Evidencia concreta:** `0,00` eventos clave en 7d/28d/90d pese a existir `rosary_start`, `rosary_complete`, `reading_depth` y `donation_click`. `14/16` sesiones de los últimos 7 días fueron `Direct` de `0 s` desde EE. UU./Francia/China.
3. **URL afectada:** Propiedad GA4 `420470819` (`G-H1RZ545XS3`) y `src/components/global/GoogleAnalytics.astro` (sin necesidad de tocar código si solo se configuran Key Events/filtros en panel).
4. **Solución recomendada:** Renombrar propiedad a `"Razón y Asombro"`, marcar como *Eventos clave*: `rosary_complete`, `rosary_start` y `donation_click` (y `reading_depth` solo si se usa como micro-conversión), configurar filtro de tráfico interno (IP del editor) y crear exploración guardada filtrada por `Organic Search` + `Referral` + `Social` (separando `Direct`).
5. **Resultado esperado:** Lectura limpia y real del crecimiento orgánico y del embudo de oración sin contaminación de bots.
6. **Cómo mediremos si funcionó:** Reportes semanales mostrando tasas de conversión (`rosary_start` → `rosary_complete`) y evolución real de usuarios orgánicos.

#### 7. Correcciones técnicas puntuales de renderizado, schema e indexación
1. **Problema detectado:** Asteriscos literales visibles en `<h1>`/`<h2>`, logo SVG no válido en `Article`, 9 enlaces internos parametrizados y `LICENCIAS.md` expuesto en GSC.
2. **Evidencia concreta:** `el-misterio-del-sufrimiento-en-la-biblia.astro` L94 y L197 (`*Salvifici Doloris*`); `publisher.logo.url: /favicon.svg` en múltiples `Article`; `9` enlaces `?misterio=` / `?prayer=`; `2` URLs `LICENCIAS.md` en *"Rastreadas: actualmente sin indexar"*.
3. **URL afectada:** `/biblia/el-misterio-del-sufrimiento-en-la-biblia/`, plantillas de `Article` JSON-LD, `/rosario/misterios-*.astro`, `/en/divine-mercy-chaplet/`, `src/worker.ts` (cabecera `X-Robots-Tag: noindex` para `*.md`).
4. **Solución recomendada:** Reemplazar `*Salvifici Doloris*` por `<em>Salvifici Doloris</em>`; cambiar `publisher.logo.url` a `/icons/icon-512x512.png` (PNG cuadrado ya existente en `public/icons/`); añadir `X-Robots-Tag: noindex` a `/LICENCIAS.md` (o enlazar a `/licencia/`); evaluar `rel="nofollow"` o navegación por hash/estado para los enlaces `?misterio=` y `?prayer=`.
5. **Resultado esperado:** Cero defectos visibles de Markdown, `Article` compatible con directrices de Google y menos ruido en el informe de cobertura de GSC.
6. **Cómo mediremos si funcionó:** Inspección de URL en vivo + reducción de las `2` URLs de `LICENCIAS.md` y menos rastreos parametrizados en GSC en 2–4 semanas.

#### 8. Diferenciar intención y resolver canibalización en `/biblia/` y `/rosario/`
1. **Problema detectado:** Dos páginas de `/biblia/` atacan *"sufrimiento"* sin contraste claro; el hub `/milagros-eucaristicos/` rankea para `frederick zugibe` por encima del artículo específico de Buenos Aires.
2. **Evidencia concreta:** GSC 90d: `frederick zugibe` (`24` impr, pos `5,9`) se atribuyó al hub `/milagros-eucaristicos/` en lugar de `/milagros-eucaristicos/buenos-aires/`.
3. **URL afectada:** `/biblia/el-misterio-del-sufrimiento-en-la-biblia/`, `/biblia/esperanza-ante-el-sufrimiento/`, `/milagros-eucaristicos/`, `/milagros-eucaristicos/buenos-aires/`, `/rosario/misterios-de-hoy/`.
4. **Solución recomendada:** Diferenciar explícitamente títulos/H1/intención entre exégesis teológica vs. consuelo bíblico; reforzar el bloque destacado de Buenos Aires dentro de `/milagros-eucaristicos/` con *anchor text* `"Dr. Frederic Zugibe — peritaje ciego en Buenos Aires (1996)"`; poner la respuesta rápida de *"¿Qué misterios tocan hoy?"* en la primera pantalla de `/rosario/misterios-de-hoy/`.
5. **Resultado esperado:** Mayor claridad temática y concentración de impresiones en la URL correcta.
6. **Cómo mediremos si funcionó:** Qué URL recibe las impresiones de `frederick zugibe` y evolución de impresiones en ambas páginas de `/biblia/` en GSC.

#### 9. Enriquecer hubs finos y personalizar `og:image`
1. **Problema detectado:** Varios hubs tienen entre `226` y `395` palabras y `24/52` páginas comparten `og-default.jpg`.
2. **Evidencia concreta:** `/santos/` (`226`), `/padre-pio/` (`300`), `/virgen-de-fatima/` (`314`), `/jesus/` (`351`), `/milagros-eucaristicos/` (`395`). `24` URLs usan `og-default.jpg` (incluyendo Salmos, hubs y páginas EN).
3. **URL afectada:** Los 5 hubs listados + páginas de Salmos, Divina Misericordia y `/en/shroud-of-turin/`.
4. **Solución recomendada:** Añadir introducción editorial de `150–250` palabras con síntesis histórica, línea de tiempo breve y enlaces contextuales en cada hub; asignar imágenes `og:image` específicas de dominio público / `src/assets/` ya verificadas.
5. **Resultado esperado:** Hubs más fuertes para posicionar consultas cabeza de clúster y mayor CTR al compartir en WhatsApp, redes sociales y Discover futuro.
6. **Cómo mediremos si funcionó:** Aumento de impresiones en los hubs y `0` artículos/hubs principales usando `og-default.jpg`.

#### 10. Sincronizar repositorio local y automatizar lectura de GSC/GA4
1. **Problema detectado:** El workspace local está desfasado del repo de producción y no hay MCP de GSC/GA4 configurado.
2. **Evidencia concreta:** Workspace local sin `.git` y sin rutas `/en/*`, `/divina-misericordia/*`, ni misterios individuales; `mcp_config.json` vacío.
3. **URL afectada:** Flujo operativo local / `reports/seo/`.
4. **Solución recomendada:** Clonar `andrescarrizo1/sitio-catolico` como workspace principal del proyecto (respaldando cualquier borrador local antes) y opcionalmente conectar **Adspirer Marketing Analytics** o servidores MCP de solo lectura para GSC/GA4.
5. **Resultado esperado:** Ediciones seguras sobre el código real y auditorías semanales automáticas rápidas y fiables.
6. **Cómo mediremos si funcionó:** Ejecución sin incidencias del informe semanal del próximo viernes.

---

## 8. Lista de Páginas que Debemos Optimizar Primero (Orden Estricto)

1. **`/milagros-eucaristicos/buenos-aires/`** — `3` clics, `49` impr, pos **`8,0`** (90d) / `6,0` (7d); `7` enlaces internos. *Optimizar title, reforzar mención a Zugibe desde el hub.*
2. **`/padre-pio/estudios-medicos-y-santo-oficio/`** — `1` clic, `40` impr, pos `11,7` (90d) / **`9,7`** (7d); solo **`3` enlaces internos**.
3. **`/ciencia-y-fe/virgen-de-guadalupe-tilma/`** — `39` impr, pos `17,8` (90d), `2.108` palabras; solo **`2` enlaces internos**. *Enorme potencial MX + US hispano.*
4. **`/ciencia-y-fe/lourdes-bureau-medical/`** — `25` impr, pos **`9,8`** (90d), `0` clics; solo **`2` enlaces internos**.
5. **`/virgen-de-fatima/milagro-del-sol/`** — `37` impr (90d), subiendo `62 → 48,9`; **sin *"Fátima"* en `<title>`** y solo **`3` enlaces internos**.
6. **`/ciencia-y-fe/sabana-santa-de-turin/` + `/en/shroud-of-turin/`** — EN pos **`5,5`** (7d), ES `1` clic / `18` impr; restaurar *STURP/C14*, corregir `og:image` y breadcrumbs EN.
7. **`/santos/carlo-acutis/`** — pos `7` (muestra 7d, `+5` impr); `<title>` pobre (`34` chars) y solo **`5` enlaces internos**.
8. **`/biblia/salmo-91-oracion-de-proteccion/`** — pos `6` (muestra 7d); alta demanda internacional y solo **`5` enlaces internos**.
9. **`/rosario/como-rezar/`** — `+16` impr nuevas en 7d; ampliar de `496` a `>1.400` palabras con oraciones completas.
10. **`/rosario/misterios-de-hoy/` + `/rosario/misterios-dolorosos/`** — mayor volumen de impresiones (`184` + `234` en 90d); respuesta inmediata arriba + ajuste de intención y enlaces internos.

---

## 9. Plan de Recuperación de 30 Días

### Semana 1 (Días 1–7) — Correcciones Críticas y Base Limpia *(Inmediatas tras aprobación)*
- **Inmediatas:**
  - Sincronizar workspace local con `andrescarrizo1/sitio-catolico`.
  - Corregir `BaseHead.astro` (T1: desbloquear longitud de `<title>`, marca `Reason & Wonder` en `/en/*`, `og:locale:alternate` condicional).
  - Corregir `Breadcrumbs.astro` en inglés, eliminar JSON-LD duplicado en `/en/index.astro`, `item` en miga #2 de `shroud-of-turin.astro` y `og:image` real en EN (T2, T8).
  - Corregir `*Salvifici Doloris*` en `<h1>`/`<h2>`, cambiar `publisher.logo.url` a `/icons/icon-512x512.png`, añadir `X-Robots-Tag: noindex` a `/LICENCIAS.md` (T3, T4).
  - Configurar GA4: renombrar propiedad, marcar Key Events (`rosary_complete`, `rosary_start`, `donation_click`), excluir IP propia y armar segmento sin ruido `Direct` (T9).
- **Verificación:** Build limpio (`astro check && astro build`), Rich Results Test en 3 URLs clave (`buenos-aires`, `en/shroud-of-turin`, `como-rezar`) y re-rastreo HTTP.

### Semana 2 (Días 8–14) — Enlazado Interno, CTR y Rescate Top 20 *(Inmediatas)*
- Reescribir `<title>` y `meta description` de las **10 páginas prioritarias** (Buenos Aires, Padre Pío, Guadalupe, Lourdes, Fátima, Sábana Santa ES/EN, Carlo Acutis, Salmo 91, Misterios de hoy).
- Implementar bloques de enlaces contextuales desde Home, `/rosario/`, `/milagros-eucaristicos/`, `/ciencia-y-fe/` y `/santos/` para elevar las 8 páginas huérfanas relativas (`2–5` enlaces → mínimo `8–12`).
- Corregir los `9` enlaces internos con `?misterio=` y `?prayer=coronilla` (evitar rastreos alternativos).
- Resolver canibalización en `/biblia/` (exégesis vs. consuelo) y añadir *anchor text* `"Dr. Frederic Zugibe"` en `/milagros-eucaristicos/` hacia `buenos-aires/`.
- **Medición (viernes):** Primera comparativa post-cambios en GSC (indexación y rastreo) y GA4 (eventos clave activos).

### Semana 3 (Días 15–21) — Profundidad Editorial e Internacionalización *(Inmediatas + Revisión)*
- **Inmediatas:**
  - Ampliar `/rosario/como-rezar/` a `1.400–1.800` palabras con todas las oraciones completas, tabla de días y FAQs.
  - Enriquecer los 4 hubs finos (`/padre-pio/`, `/virgen-de-fatima/`, `/santos/`, `/milagros-eucaristicos/`).
  - Sustituir `og-default.jpg` en al menos los hubs, Salmos y páginas de Divina Misericordia.
  - Revisar tono en español neutro / zonas horarias (p. ej. `15:00 hs` en Hora de la Misericordia) para MX, EE. UU. hispano, ES y CO.
- **Requieren investigación adicional:**
  - Validar en GSC si `/en/shroud-of-turin/` y `carlo-acutis` sostienen posiciones Top 10 con mayor volumen antes de planificar traducciones adicionales.

### Semana 4 (Días 22–30) — Autoridad Externa, Distribución y Evaluación *(Ejecución + Medición)*
- **Inmediatas (difusión ética):**
  - Contactar primeras `15–20` parroquias, colegios católicos, blogs de apologética y grupos de oración (AR, MX, ES, CO, US) ofreciendo `/embed/rosario/` y los dossiers científicos (`/milagros-eucaristicos/buenos-aires/`, `/ciencia-y-fe/virgen-de-guadalupe-tilma/`).
  - Preparar campaña editorial de la **Divina Misericordia** (enero–marzo, rumbo a la Fiesta de la Misericordia en Pascua 2027).
- **Requieren investigación adicional:**
  - Evaluar con datos de 28 días qué consultas `5–20` subieron de posición y definir los 2–3 nuevos artículos puente (candidatos: *Tixtla 2006* y *Sangre AB en milagros eucarísticos vs. Sábana Santa*).
  - Decidir si conectar Adspirer Marketing Analytics o MCP directo para eliminar la dependencia del navegador en los reportes semanales.

---

## 10. Protocolo de Seguimiento Semanal (Viernes 19:00 Argentina)

Cada viernes a las **19:00 (`America/Argentina/Buenos_Aires`)**:

1. Leer el último informe en `reports/seo/` para mantener línea base y lista de acciones ejecutadas.
2. Consultar **GSC** (7 días completos más recientes vs. 7 anteriores + 28 días) y **GA4** (7d vs. 7d y 28d, filtrando ruido `Direct`).
3. Contrastar resultados con las recomendaciones implementadas (indexación, posición media por página prioritaria, CTR en Top 5–20, sesiones `google / organic` y eventos clave `rosary_start` / `rosary_complete`).
4. Detectar cualquier caída nueva, error de renderizado o enlace roto.
5. Actualizar el Top 10 de prioridades y guardar un **nuevo archivo fechado** `reports/seo/YYYY-MM-DD-auditoria-seo-razon-y-asombro.md` sin sobrescribir informes anteriores.

> **Estado de la automatización:** Se configurará **`Auditoría SEO Semanal — Razón y Asombro`** con cron `CRON_TZ=America/Argentina/Buenos_Aires 0 19 * * 5`. Por seguridad, se crea **deshabilitada** hasta que el propietario la habilite desde su tarjeta o el panel de Automations.

---

## 11. Limitaciones y Notas de Integridad de Datos

- Ninguna métrica fue inventada ni estimada; todas provienen de lecturas directas en GSC (`2026-12-28`), GA4 (`2026-12-28`), rastreo HTTP de las 52 URLs de producción y código de `andrescarrizo1/sitio-catolico` (`72472ea`).
- GSC oculta las consultas exactas responsables de los `13` clics históricos (política estándar de anonimización de consultas raras).
- Las consultas con `1–2` impresiones se etiquetaron como muestras pequeñas y no se tratan como tendencias consolidadas.
- El informe **no afirma penalización algorítmica ni manual** (acciones manuales = `0`, 52/52 URLs indexadas).
- La coincidencia del bache de impresiones (`16–17 dic`) con el despliegue del `16 dic` se documenta como **correlación temporal**, no causalidad comprobada.
- No se modificó ningún archivo del sitio ni se realizó ningún cambio en producción.
