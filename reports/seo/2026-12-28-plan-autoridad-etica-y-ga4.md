# Plan de Autoridad Ética Externa y Guía Operativa GA4 — Razón y Asombro

**Fecha:** 28 de diciembre de 2026  
**Sitio:** [https://razonyasombro.com/](https://razonyasombro.com/)  
**Base estratégica:** Complementa y amplía [KIT_DISTRIBUCION_PARROQUIAS_Y_COMUNIDADES.md](../../docs/KIT_DISTRIBUCION_PARROQUIAS_Y_COMUNIDADES.md)  
**Estado:** Plan y **BORRADORES** listos para revisión. **No se ha enviado ningún correo ni se ha modificado ninguna configuración en GA4.**

---

## PARTE 1 — Plan de Autoridad Externa y Enlaces Éticos

### Diagnóstico de partida (evidencia real)
En los últimos 90 días, Google Analytics 4 registra un único referido externo editorial (`aocr.org`, `1` sesión). El sitio tiene `52/52` URLs indexadas, `0` acciones manuales y excelente retención cuando llega tráfico desde Google (`google / organic`: `88,24 %` de tasa de interacción y `7 min 13 s` de tiempo medio por sesión), pero carece de la autoridad de dominio necesaria para disputar primeras posiciones en búsquedas competitivas de España, México, EE. UU. y Latinoamérica.

**Principio rector:** cero compra de backlinks, cero directorios spam, cero automatización masiva de correos. Cada contacto debe ofrecer un **recurso gratuito genuinamente útil** o una **referencia documental rigurosa** con licencia abierta `CC BY 4.0`.

### 1.1 Propuesta de valor del Santo Rosario Interactivo gratuito
Qué hace único al activo `/embed/rosario/` (documentado en `/parroquias/`):
- **100 % gratuito y sin publicidad invasiva**, sin pop-ups, sin registro obligatorio y sin cookies de seguimiento publicitario.
- **Inserción en 1 minuto** mediante `<iframe>` en WordPress, Wix, Blogger o HTML plano (con cabecera `frame-ancestors *` habilitada exclusivamente en `/embed/*`).
- **Detección automática** de los misterios correspondientes al día (Gozosos, Luminosos, Dolorosos o Gloriosos).
- **Guía visual cuenta por cuenta** con textos bíblicos (Torres Amat 1825, dominio público), español/latín y funcionamiento móvil óptimo.
- **Beneficio real para la parroquia o colegio:** retiene a los feligreses/familias en su propia web parroquial ofreciéndoles una herramienta diaria de oración, con atribución discreta y limpia hacia `razonyasombro.com`.

### 1.2 Categorías y prospectos legítimos sugeridos (sin inventar datos privados)

> *Nota:* Verificar siempre la persona de contacto pública y la política editorial en la web de cada organización antes de escribir.

| Categoría | Perfil de prospecto legítimo | Región prioritaria | Activo principal a ofrecer |
| :--- | :--- | :--- | :--- |
| **Parroquias con web activa** | Parroquias urbanas y santuarios locales (empezar por la propia diócesis del proyecto) con sección de *Recursos*, *Oración* o *Liturgia*. | Argentina, México, España, Colombia, Perú | Widget `/embed/rosario/` (`/parroquias/`) |
| **Colegios y universidades católicas** | Departamentos de Pastoral / Catequesis escolar y blogs de capellanía que publican recursos para familias y alumnos. | Argentina, México, España, EE. UU. (bilingüe) | Widget `/embed/rosario/` + `/rosario/como-rezar/` |
| **Blogs católicos y portales de catequesis** | Sitios independientes de catequistas, apostolados marianos y portales formativos (p. ej. listas de *"recursos católicos gratuitos"*). | México, España, Colombia, EE. UU. hispano | `/rosario/como-rezar/`, `/milagros-eucaristicos/` (CC BY 4.0) |
| **Comunidades y grupos de oración** | Grupos parroquiales del Rosario, Cenáculos marianos, movimientos juveniles y apostolados de Divina Misericordia. | Toda Hispanoamérica + EE. UU. | `/rosario/misterios-de-hoy/`, `/divina-misericordia/` |
| **Sitios de apologética y formación** | Comunidades que abordan dudas frecuentes sobre Eucaristía, apariciones o fe y razón. | España, México, EE. UU. | `/milagros-eucaristicos/buenos-aires/`, `/ciencia-y-fe/sabana-santa-de-turin/`, `/ciencia-y-fe/criterios-vaticano-apariciones-sobrenaturales/` |
| **Divulgación histórica y cultural** | Boletines, podcasts o revistas de historia religiosa, arte sacro o diálogo ciencia-fe. | Internacional (ES / EN) | `/ciencia-y-fe/virgen-de-guadalupe-tilma/`, `/ciencia-y-fe/lourdes-bureau-medical/`, `/en/shroud-of-turin/` |

### 1.3 Borradores de correos personalizados *(PENDIENTES DE AUTORIZACIÓN — NO ENVIADOS)*

#### Borrador A — Parroquias y colegios católicos (Widget gratuito del Rosario)
```text
Asunto: Recurso gratuito sin publicidad para la web de [Nombre de la Parroquia/Colegio]: Santo Rosario Interactivo

Estimado/a [Nombre / Párroco / Equipo de Pastoral de Nombre]:

Espero que se encuentren muy bien. Mi nombre es Andrés y coordino Razón y Asombro (https://razonyasombro.com/), un proyecto editorial católico independiente, gratuito y sin publicidad.

Revisando su sitio web vi que comparten recursos de oración y formación para su comunidad. Por si les resulta útil, desarrollamos un widget gratuito del Santo Rosario Interactivo que pueden integrar en cualquier página (WordPress, Wix o HTML) en menos de un minuto:

- Detecta automáticamente los misterios del día (Gozosos, Luminosos, Dolorosos o Gloriosos).
- Guía cuenta por cuenta con citas bíblicas (Torres Amat, 1825) y textos en español y latín.
- No muestra anuncios, no pide registro y no rastrea datos personales de los visitantes.

Pueden probarlo y copiar el código listo para insertar aquí:
https://razonyasombro.com/parroquias/

Si desean probarlo o necesitan ayuda técnica para adaptarlo a su página, quedo con gusto a su disposición. No hay ningún costo ni compromiso.

Un saludo cordial,
Andrés Carrizo
Razón y Asombro — https://razonyasombro.com/
```

#### Borrador B — Blogs católicos y sitios de apologética (Dossier documental)
```text
Asunto: Material documental con fuentes primarias sobre [Buenos Aires 1996 / Guadalupe / Padre Pío]

Hola [Nombre]:

Leí tu artículo sobre [tema concreto y mención real a algo que escribió el autor] y me gustó mucho el cuidado con el que abordás el tema.

Te escribo brevemente porque en Razón y Asombro (https://razonyasombro.com/) publicamos expedientes con fuentes primarias, distinción entre hechos verificados y debate científico, y licencia abierta CC BY 4.0 (sin publicidad ni sensacionalismo).

Creo que estos dos recursos podrían sumar contexto si alguna vez actualizás tu nota o preparás una lista de lecturas recomendadas:
- Milagro Eucarístico de Buenos Aires (1996) y el peritaje a ciegas del Dr. Frederic Zugibe (con estatus canónico exacto): https://razonyasombro.com/milagros-eucaristicos/buenos-aires/
- Guía práctica completa de Cómo Rezar el Santo Rosario (con todas las oraciones y Letanías Lauretanas): https://razonyasombro.com/rosario/como-rezar/

Si te sirve citar algún dato o fragmento, podés reutilizarlo libremente con atribución. Gracias por tu trabajo.

Un abrazo,
Andrés Carrizo — https://razonyasombro.com/
```

#### Borrador C — Divulgación histórica / ciencia y fe (Guadalupe y Buenos Aires)
```text
Asunto: Fuentes verificadas sobre la Tilma de Guadalupe y los peritajes de Buenos Aires (1996)

Hola [Nombre / Redacción]:

Sigo con interés su trabajo en [nombre del medio, boletín o podcast] sobre historia religiosa y diálogo ciencia-fe.

Quería compartirles dos dossiers que acabamos de revisar en Razón y Asombro (https://razonyasombro.com/) separando explícitamente los datos primarios verificables de las afirmaciones populares sin respaldo documental:
- Tilma de la Virgen de Guadalupe (1531): conservación de la fibra de agave, aclaración del estudio infrarrojo independiente de Callahan (CARA, 1981), atribución testimonial a Richard Kuhn y debate oftalmológico sobre los reflejos oculares: https://razonyasombro.com/ciencia-y-fe/virgen-de-guadalupe-tilma/
- Milagros Eucarísticos (Lanciano, Buenos Aires 1996, Sokółka y Legnica): tabla comparativa de hallazgos histológicos, investigadores y estatus eclesial: https://razonyasombro.com/milagros-eucaristicos/

Si están preparando algún episodio o artículo sobre estos temas y les resulta útil intercambiar bibliografía primaria, con gusto les comparto el listado de referencias.

Saludos cordiales,
Andrés Carrizo — https://razonyasombro.com/
```

#### Borrador D — Propuesta de colaboración editorial abierta (CC BY 4.0)
```text
Asunto: Propuesta de colaboración editorial (recursos abiertos CC BY 4.0)

Estimado/a [Nombre / Equipo]:

Desde Razón y Asombro (https://razonyasombro.com/) trabajamos con licencia abierta Creative Commons Attribution 4.0 (CC BY 4.0) precisamente para que parroquias, catequistas y proyectos educativos puedan reutilizar textos, guías de oración y bibliografías documentadas sin barreras de derechos.

Me gustaría proponerles una colaboración concreta y sencilla:
1. Podemos compartirles una versión embebible del Santo Rosario Interactivo (/parroquias/) adaptada a su sección de oración.
2. O bien preparar una ficha/guía conjunta (por ejemplo, sobre el Rosario paso a paso, los criterios del Vaticano 2024 o el acompañamiento en la Divina Misericordia) con enlace mutuo y revisión conjunta de fuentes.

Si les parece interesante, quedo atento para coordinar detalles.

Un saludo cordial,
Andrés Carrizo — https://razonyasombro.com/
```

### 1.4 Cadencia recomendada de ejecución (sin spam)
- **Semanas 1–2:** Contactar manualmente **5 parroquias/colegios** (Borrador A) + **2 comunidades reales** de oración. Personalizar cada correo con 1 línea real sobre su web.
- **Semanas 3–4:** Contactar **5 blogs/catequistas** (Borrador B/D) + **3 espacios de divulgación histórica/ciencia-fe** (Borrador C).
- **Seguimiento:** Registrar cada envío en una planilla simple (entidad, URL, fecha, respuesta, enlace conseguido o widget instalado). Máximo 1 seguimiento amable a los 10–14 días.

---

## PARTE 2 — Guía Operativa Paso a Paso para Google Analytics 4

**Cuenta:** `andres-cuenta` (`296860903`)  
**Propiedad:** `420470819` (actualmente llamada `"la libertad avnazando"`)  
**Flujo web:** `pagina.web.catolica` | `https://razonyasombro.com` | **`G-H1RZ545XS3`**

> **Importante:** Ninguno de estos pasos fue aplicado todavía en GA4. Requieren tu aprobación manual dentro del panel de **Administración**.

### 2.1 Renombrar la propiedad (claridad operativa)
1. Ir a **Administrar → Propiedad → Detalles de la propiedad**.
2. Cambiar el nombre de `"la libertad avnazando"` a **`Razón y Asombro`**.
3. Verificar zona horaria `Argentina (GMT-03:00)` (mantener) y guardar.

### 2.2 Marcar Eventos Clave (*Key Events*) prioritarios
En **Administrar → Visualización de datos → Eventos clave / Eventos**:
1. Activar el interruptor **"Marcar como evento clave"** para:
   - **`rosary_start`** (inicio real de rezo guiado).
   - **`rosary_complete`** (conversión espiritual principal: rosario completado).
   - **`donation_click`** (cuando aparezca registrado tras el primer clic real; o crearlo manualmente por nombre exacto en *Eventos clave → Nuevo evento clave*).
2. **NO marcar `reading_depth` como Evento Clave** — mantenerlo como indicador secundario de calidad de lectura en informes de *Eventos* y *Explorar* para no inflar la tasa de conversión.

### 2.3 Excluir tráfico interno (pruebas del propio editor)
1. Ir a **Administrar → Flujos de datos → `pagina.web.catolica` → Configurar ajustes de etiquetas → Mostrar más → Definir tráfico interno**.
2. Crear una regla llamada `IP Editor`:
   - `traffic_type` = `internal`
   - Dirección IP = tu IP pública actual (consultar *"mi IP"* antes de guardarla; si tu IP es dinámica, revisarla periódicamente).
3. Ir a **Administrar → Recogida y modificación de datos → Filtros de datos**.
4. Activar el filtro `Internal Traffic` en modo **`Prueba`** durante 48 horas para verificar en el informe *Tiempo real* / *En vista de depuración* que no bloquea visitas externas, y recién luego pasarlo a **`Activo`**.

### 2.4 Separar tráfico orgánico real del tráfico `Direct` sospechoso (SIN suponer que todo `Direct` sea bot)
En la auditoría de 90 días (`29 sept–27 dic 2026`), `171` de `203` sesiones entraron como `(direct) / (none)`. **No todo tráfico `Direct` es necesariamente bot:** incluye marcadores, tráfico desde apps móviles sin *referrer*, clics desde WhatsApp/Telegram y pruebas propias. Sin embargo, sí se detectó un subconjunto con **características altamente sospechosas de tráfico automatizado/crawler**:
- Pico abrupto de `78` sesiones `Direct` el `lun 02 nov 2026` (día siguiente al lanzamiento).
- En la semana `20–26 dic 2026`: `14` de `16` sesiones fueron `Direct` de escritorio entrando exclusivamente a `/` desde EE. UU. (`11`), Francia (`2`) y China (`1`), con `0` sesiones con interacción y `0 s` de tiempo medio.

**Cómo separarlos en *Explorar → En blanco* (sin alterar la recolección de datos):**
1. **Segmento 1 — `"Orgánico Real"`:** `Grupo de canales principal de la sesión` coincide exactamente con `Organic Search` *(recordar: en GA4 este grupo agrupa Google, Bing, DuckDuckGo y búsquedas de Yahoo; para aislar solo Google usar `Fuente/medio de la sesión` = `google / organic`)*.
2. **Segmento 2 — `"Referidos + Social"`:** `Grupo de canales principal de la sesión` coincide con expresión regular `Referral|Organic Social`.
3. **Segmento 3 — `"Direct Sospechoso (0s / Home)"` (solo para diagnóstico):** `Fuente/medio` = `(direct) / (none)` **Y** `Página de destino` = `/` **Y** `Sesión con interacción` = `false` **Y** `Duración de la sesión` ≤ `1 s`.
4. Guardar la exploración como **`Seguimiento SEO Semanal — Tráfico Limpio`** y usarla cada viernes para no dejar que los picos automatizados en `/` distorsionen la tasa de interacción real.

### 2.5 Recordatorio sobre dimensiones en GA4
Al comparar períodos en los informes semanales, **no mezclar**:
- **Grupo de canales principal de la sesión** (en 90d: `Organic Search` = `23` sesiones, que incluye buscadores + redirecciones de búsqueda como `rd.search.yahoo.com` y `pe.search.yahoo.com`).
- **Fuente / medio de la sesión** (en 90d: `google / organic` = `17` sesiones, `88,24 %` tasa de interacción y `7 min 13 s` de tiempo medio).
