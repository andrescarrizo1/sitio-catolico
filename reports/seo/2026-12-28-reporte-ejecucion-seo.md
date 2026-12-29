# Reporte Final de Ejecución SEO — Razón y Asombro

**Fecha:** 28 de diciembre de 2026  
**Sitio:** [https://razonyasombro.com/](https://razonyasombro.com/)  
**Repositorio:** `https://github.com/andrescarrizo1/sitio-catolico`  
**Commit base (`origin/main`):** `72472ea4b3ffecb410faa9d367d0db66a4e72e18`  
**Rama de trabajo:** `seo/recovery-january-2027`  
**Documento de referencia base:** [2026-12-28-auditoria-seo-razon-y-asombro.md](./2026-12-28-auditoria-seo-razon-y-asombro.md)  
**Estado:** Listo para revisión. **NO se realizó `git push`, NO se desplegó a producción, NO se enviaron correos y NO se modificó GA4.**

---

## 1. Resumen ejecutivo de cambios realizados

Se pasó del diagnóstico a la ejecución completa sobre el código real de producción (`main` @ `72472ea`), en una rama aislada y con respaldo previo verificado:

- **Fase Cero (`37245d0`):** Respaldo local completo en `scratch/backup-local-pre-sync-2026-12-28`, sincronización segura del workspace con `origin/main` preservando `.env`, `proyecto_backup.zip` e informe SEO base, creación de la rama `seo/recovery-january-2027` y captura de línea base de `dist/`.
- **Etapa A (`aba9728`):** Corrección de `BaseHead.astro` (sin recorte rígido a 41 chars, marca `Reason & Wonder` en inglés, `og:locale:alternate` condicional solo en pares bilingües reales), `Breadcrumbs.astro` en inglés (`Home` → `/en/`), eliminación de JSON-LD duplicado en `/en/`, `BreadcrumbList` completo en `/en/shroud-of-turin/` y `/en/divine-mercy-chaplet/`, imagen OG real en `/en/shroud-of-turin/`, reemplazo de `favicon.svg` por `/icons/icon-512.png` (`512×512`) en **las 52 páginas**, corrección de 5 líneas con asteriscos Markdown literales en `el-misterio-del-sufrimiento-en-la-biblia.astro`, eliminación de miga duplicada `Inicio` en las 3 páginas de Divina Misericordia, `X-Robots-Tag: noindex, follow` para `.md` en `src/worker.ts`, enlace de `/metodologia/` a `/licencia/`, y migración de los 9 enlaces internos `?misterio=`/`?prayer=` a fragmentos `#` (manteniendo compatibilidad retroactiva con `?query` en `RosaryApp.tsx`).
- **Etapa B (`059832c`):** Optimización de `seo_title`/`seo_description`, rigor científico y enlazado contextual en todas las páginas de Prioridad 1 (Buenos Aires, Padre Pío, Lourdes) y Prioridad 2 (Guadalupe, Fátima, Sábana Santa ES/EN, Carlo Acutis, Salmo 91), diferenciación anti-canibalización en `/biblia/` (exégesis vs. consuelo), actualización de afirmaciones imprecisas en portada (`index.astro`) y `ciencia-y-fe/index.astro`, corrección de errata (`directly` → `directamente`) en `milagro-del-sol.mdx`, refuerzo temático en `NextStep.astro` y eliminación del enlace duplicado a `/licencia/` en `Footer.astro`.
- **Etapa C (`3c8ac8f`):** Expansión real de `/rosario/como-rezar/` (`496 → 1.649` palabras con todas las oraciones tradicionales íntegras, Letanías Lauretanas, tabla de días y misterios, errores frecuentes y FAQs accesibles), enriquecimiento de los 5 hubs temáticos (`milagros-eucaristicos/`, `padre-pio/`, `virgen-de-fatima/`, `santos/`, `jesus/`), asignación de `og:image` propios a los 6 hubs (`og-default.jpg`: `24 → 17` páginas) y pulido de títulos/descripciones extensas o redundantes.
- **Etapa D (`70203f6`):** Plan de autoridad ética externa con prospectos legítimos, 4 borradores de correos personalizados (sin enviar) y guía operativa paso a paso para GA4 (`420470819` / `G-H1RZ545XS3`) en [2026-12-28-plan-autoridad-etica-y-ga4.md](./2026-12-28-plan-autoridad-etica-y-ga4.md).

---

## 2. Commit base y rama utilizada

- **Commit base (`origin/main`):** `72472ea4b3ffecb410faa9d367d0db66a4e72e18`
- **Rama de trabajo:** `seo/recovery-january-2027`
- **Commits en la rama (sin push):**
  - `37245d0 docs(seo): registrar fase 0 y auditoria SEO base 2026-12-28`
  - `aba9728 fix(seo,i18n,schema): corregir BaseHead, i18n EN, JSON-LD, H1 y parametros`
  - `059832c feat(seo): optimizar paginas prioritarias, rigor editorial, grafo interno y canibalizacion`
  - `3c8ac8f feat(content): ampliar guia como-rezar, enriquecer hubs tematicos e imagenes OG`
  - `70203f6 docs(seo,growth): agregar plan de autoridad etica, borradores y guia GA4`

---

## 3. Archivos modificados y creados (`git diff --name-status main..HEAD`)

| Estado | Archivo |
| :---: | :--- |
| `A` | `reports/seo/2026-12-28-auditoria-seo-razon-y-asombro.md` |
| `A` | `reports/seo/2026-12-28-fase-0-estado-inicial.md` |
| `A` | `reports/seo/2026-12-28-plan-autoridad-etica-y-ga4.md` |
| `M` | `src/components/global/BaseHead.astro` |
| `M` | `src/components/global/Breadcrumbs.astro` |
| `M` | `src/components/global/Footer.astro` |
| `M` | `src/components/rosario/RosaryApp.tsx` |
| `M` | `src/components/ui/NextStep.astro` |
| `M` | `src/content.config.ts` |
| `M` | `src/content/biblia/esperanza-ante-el-sufrimiento.json` |
| `M` | `src/content/biblia/salmo-23-el-senor-es-mi-pastor.json` |
| `M` | `src/content/biblia/salmo-91-oracion-de-proteccion.json` |
| `M` | `src/content/ciencia-fe/criterios-vaticano-apariciones-sobrenaturales.mdx` |
| `M` | `src/content/ciencia-fe/lourdes-bureau-medical.mdx` |
| `M` | `src/content/ciencia-fe/sabana-santa-de-turin.mdx` |
| `M` | `src/content/ciencia-fe/virgen-de-guadalupe-tilma.mdx` |
| `M` | `src/content/fatima/milagro-del-sol.mdx` |
| `M` | `src/content/jesus/el-buen-samaritano.mdx` |
| `M` | `src/content/jesus/parabola-del-hijo-prodigo.mdx` |
| `M` | `src/content/milagros/buenos-aires.mdx` |
| `M` | `src/content/milagros/lanciano.mdx` |
| `M` | `src/content/milagros/legnica.mdx` |
| `M` | `src/content/milagros/sokolka.mdx` |
| `M` | `src/content/santos/carlo-acutis.mdx` |
| `M` | `src/content/santos/estudios-medicos-y-santo-oficio.mdx` |
| `M` | `src/content/santos/faustina-kowalska.mdx` |
| `M` | `src/layouts/ArticleLayout.astro` |
| `M` | `src/layouts/BaseLayout.astro` |
| `M` | `src/layouts/FactLayout.astro` |
| `M` | `src/pages/acerca.astro` |
| `M` | `src/pages/apologetica/index.astro` |
| `M` | `src/pages/biblia/[tema].astro` |
| `M` | `src/pages/biblia/el-misterio-del-sufrimiento-en-la-biblia.astro` |
| `M` | `src/pages/ciencia-y-fe/[slug].astro` |
| `M` | `src/pages/ciencia-y-fe/index.astro` |
| `M` | `src/pages/divina-misericordia/fiesta-de-la-misericordia.astro` |
| `M` | `src/pages/divina-misericordia/hora-de-la-misericordia.astro` |
| `M` | `src/pages/divina-misericordia/index.astro` |
| `M` | `src/pages/en/divine-mercy-chaplet.astro` |
| `M` | `src/pages/en/index.astro` |
| `M` | `src/pages/en/interactive-rosary.astro` |
| `M` | `src/pages/en/rosary/how-to-pray.astro` |
| `M` | `src/pages/en/shroud-of-turin.astro` |
| `M` | `src/pages/index.astro` |
| `M` | `src/pages/jesus/[slug].astro` |
| `M` | `src/pages/jesus/index.astro` |
| `M` | `src/pages/metodologia.astro` |
| `M` | `src/pages/milagros-eucaristicos/[slug].astro` |
| `M` | `src/pages/milagros-eucaristicos/index.astro` |
| `M` | `src/pages/padre-pio/[slug].astro` |
| `M` | `src/pages/padre-pio/index.astro` |
| `M` | `src/pages/rosario/como-rezar.astro` |
| `M` | `src/pages/rosario/index.astro` |
| `M` | `src/pages/rosario/misterios-de-hoy.astro` |
| `M` | `src/pages/rosario/misterios-dolorosos.astro` |
| `M` | `src/pages/rosario/misterios-gloriosos.astro` |
| `M` | `src/pages/rosario/misterios-gozosos.astro` |
| `M` | `src/pages/rosario/misterios-luminosos.astro` |
| `M` | `src/pages/santos/[slug].astro` |
| `M` | `src/pages/santos/index.astro` |
| `M` | `src/pages/virgen-de-fatima/[slug].astro` |
| `M` | `src/pages/virgen-de-fatima/index.astro` |
| `M` | `src/worker.ts` |

---

## 4. Problemas técnicos corregidos (verificados en `dist/`)

| Chequeo automatizado (`audit_dist.py`) | Antes (`72472ea`) | Después (`seo/recovery-january-2027`) | Estado |
| :--- | ---: | ---: | :---: |
| URLs en `sitemap-0.xml` | `52` | `52` | ✅ 100 % preservadas |
| Páginas faltantes en `dist/` | `0` | `0` | ✅ |
| Canonicals incorrectas | `0` | `0` | ✅ |
| `<h1>` con asteriscos `*` literales | `1` | `0` | ✅ Corregido (5 líneas en total) |
| Errores de sintaxis JSON-LD | `0` | `0` | ✅ |
| URLs con `favicon.svg` en JSON-LD | `52` | `0` | ✅ PNG `icon-512.png` |
| `BreadcrumbList` incompletos (sin `item`) | `2` | `0` | ✅ Corregido |
| JSON-LD duplicado (`Organization`/`WebSite`) | `1` | `0` | ✅ Corregido en `/en/` |
| Páginas usando `og-default.jpg` | `24` | `17` | ✅ Hubs + Shroud EN |
| Páginas emitiendo `og:locale:alternate` | `52` | `10` | ✅ Solo 5 pares ES↔EN |
| Enlaces internos con `?misterio=` / `?prayer=` | `9` | `0` | ✅ Migrados a `#` |
| Enlaces internos hacia `.md` (`/LICENCIAS.md`) | `1` | `0` | ✅ + `noindex` en Worker |
| Enlaces internos rotos | `0` | `0` | ✅ |

Además, se verificó en las 5 URLs `/en/*`: `og:site_name = 'Reason & Wonder'`, `og:locale:alternate = 'es_LA'`, `BreadcrumbList` iniciando en `Home` (`href='/en/'`), y `title` con marca inglesa `| Reason & Wonder`.

---

## 5. Nuevos títulos y descripciones renderizados (comparativa exacta antes vs. después)

### 5.1 Títulos modificados
| Ruta | Antes | Después |
| :--- | :--- | :--- |
| `/` | Fe Católica y Evangelio \| Razón y Asombro | Fe Católica, Evangelio y Rigor Documental \| Razón y Asombro |
| `/acerca/` | Misión y Principios \| Razón y Asombro | Misión, Principios y Fidelidad Eclesial \| Razón y Asombro |
| `/apologetica/` | El Escudo de la Fe \| Razón y Asombro | El Escudo de la Fe: Respuestas Bíblicas a Objeciones Católicas \| Razón y Asombro |
| `/autor/` | Equipo Editorial \| Razón y Asombro | Responsable Editorial y Equipo \| Razón y Asombro |
| `/biblia/` | Biblia y Conversión \| Razón y Asombro | Biblia y Conversión: Versículos por Temas Espirituales \| Razón y Asombro |
| `/biblia/el-misterio-del-sufrimiento-en-la-biblia/` | El Misterio del Sufrimiento en la Biblia \| Razón y Asombro | El Misterio del Sufrimiento en la Biblia: Job, la Cruz y Salvifici Doloris \| Razón y Asombro |
| `/biblia/esperanza-ante-el-sufrimiento/` | Esperanza en el Sufrimiento \| Razón y Asombro | Versículos Bíblicos de Esperanza y Consuelo en el Sufrimiento \| Razón y Asombro |
| `/biblia/salmo-23-el-senor-es-mi-pastor/` | Salmo 23: El Señor es mi Pastor \| Razón y Asombro | Salmo 23 Completo: El Señor es mi Pastor, Significado y Meditación \| Razón y Asombro |
| `/biblia/salmo-91-oracion-de-proteccion/` | Salmo 91: Oración de Protección \| Razón y Asombro | Salmo 91 Completo: Oración de Protección, Significado y Meditación \| Razón y Asombro |
| `/ciencia-y-fe/` | Ciencia y Fe Católica \| Razón y Asombro | Ciencia y Fe Católica: Evidencia Empírica y Forense \| Razón y Asombro |
| `/ciencia-y-fe/criterios-vaticano-apariciones-sobrenaturales/` | Criterios del Vaticano: Normas 2024 \| Razón y Asombro | Criterios del Vaticano para Apariciones (Normas 2024) \| Razón y Asombro |
| `/ciencia-y-fe/lourdes-bureau-medical/` | El Bureau Médical de Lourdes \| Razón y Asombro | Bureau Médical de Lourdes: Protocolo Científico y los 7 Criterios Médicos \| Razón y Asombro |
| `/ciencia-y-fe/sabana-santa-de-turin/` | La Sábana Santa de Turín \| Razón y Asombro | Sábana Santa de Turín: STURP, Carbono 14 y Estudios Científicos \| Razón y Asombro |
| `/ciencia-y-fe/virgen-de-guadalupe-tilma/` | Virgen de Guadalupe: Ciencia y la Tilma \| Razón y Asombro | La Tilma de la Virgen de Guadalupe: Estudios del Ayate, Pigmentos y Ojos \| Razón y Asombro |
| `/consuelo/` | Consuelo Espiritual \| Razón y Asombro | Consuelo Espiritual y Paz para el Alma \| Razón y Asombro |
| `/contacto/` | Contacto e Intenciones \| Razón y Asombro | Contacto e Intenciones de Oración \| Razón y Asombro |
| `/divina-misericordia/` | La Divina Misericordia \| Razón y Asombro | La Divina Misericordia: Historia, 5 Formas de Devoción y Diario \| Razón y Asombro |
| `/divina-misericordia/fiesta-de-la-misericordia/` | Fiesta de la Divina Misericordia \| Razón y Asombro | Fiesta de la Divina Misericordia: Promesas e Indulgencias \| Razón y Asombro |
| `/divina-misericordia/hora-de-la-misericordia/` | La Hora de la Misericordia: 15:00 hs \| Razón y Asombro | La Hora de la Misericordia (15:00 / 3:00 PM): Significado y Oración \| Razón y Asombro |
| `/en/` | Reason & Wonder \| Razón y Asombro | Catholic Faith, Science & Interactive Prayer \| Reason & Wonder |
| `/en/divine-mercy-chaplet/` | Chaplet of Divine Mercy \| Razón y Asombro | Chaplet of Divine Mercy: Prayers, Promises & History \| Reason & Wonder |
| `/en/interactive-rosary/` | Interactive Rosary \| Razón y Asombro | Interactive Catholic Rosary & Bead Visualizer \| Reason & Wonder |
| `/en/rosary/how-to-pray/` | How to Pray the Rosary \| Razón y Asombro | How to Pray the Rosary Step by Step: Complete Beginner Guide \| Reason & Wonder |
| `/en/shroud-of-turin/` | The Shroud of Turin \| Razón y Asombro | The Shroud of Turin: STURP, Carbon-14 & Scientific Studies \| Reason & Wonder |
| `/jesus/` | Jesús y sus Enseñanzas \| Razón y Asombro | Jesús y sus Enseñanzas: Evangelio, Parábolas y Bienaventuranzas \| Razón y Asombro |
| `/jesus/el-buen-samaritano/` | La Parábola del Buen Samaritano \| Razón y Asombro | Parábola del Buen Samaritano (Lc 10): Explicación Bíblica \| Razón y Asombro |
| `/jesus/parabola-del-hijo-prodigo/` | El Hijo Pródigo \| Razón y Asombro | Parábola del Hijo Pródigo (Lc 15): Explicación y Significado \| Razón y Asombro |
| `/metodologia/` | Metodología Editorial \| Razón y Asombro | Metodología Editorial y Criterios de Verificación \| Razón y Asombro |
| `/milagros-eucaristicos/` | Milagros Eucarísticos: Pruebas Científicas \| Razón y Asombro | Milagros Eucarísticos y Ciencia: Peritajes Médicos, Lanciano y Buenos Aires \| Razón y Asombro |
| `/milagros-eucaristicos/buenos-aires/` | Milagro Eucarístico de Buenos Aires (1996) \| Razón y Asombro | Milagro Eucarístico de Buenos Aires (1996): Peritaje del Dr. Frederic Zugibe \| Razón y Asombro |
| `/milagros-eucaristicos/lanciano/` | Milagro Eucarístico de Lanciano \| Razón y Asombro | Milagro Eucarístico de Lanciano: Historia y Análisis Científico \| Razón y Asombro |
| `/milagros-eucaristicos/legnica/` | Milagro Eucarístico de Legnica \| Razón y Asombro | Milagro Eucarístico de Legnica (2013): Peritaje Forense \| Razón y Asombro |
| `/milagros-eucaristicos/sokolka/` | Milagro Eucarístico de Sokółka \| Razón y Asombro | Milagro Eucarístico de Sokółka (2008): Tejido Cardíaco y Pan \| Razón y Asombro |
| `/oracion/` | Muro de Oración \| Razón y Asombro | Muro de Oración y Comunión de los Santos \| Razón y Asombro |
| `/padre-pio/` | San Pío de Pietrelcina \| Razón y Asombro | San Pío de Pietrelcina (Padre Pío): Vida, Estigmas y Peritajes \| Razón y Asombro |
| `/padre-pio/estudios-medicos-y-santo-oficio/` | Estigmas del Padre Pío: Peritajes Médicos \| Razón y Asombro | Estigmas del Padre Pío: Peritajes Médicos y Decretos del Santo Oficio \| Razón y Asombro |
| `/rosario/` | Santo Rosario Interactivo \| Razón y Asombro | Santo Rosario Interactivo con Visor de Cuentas \| Razón y Asombro |
| `/rosario/como-rezar/` | Cómo Rezar el Santo Rosario \| Razón y Asombro | Cómo Rezar el Santo Rosario Paso a Paso: Guía Completa y Oraciones \| Razón y Asombro |
| `/rosario/misterios-de-hoy/` | Misterios del Rosario de Hoy \| Razón y Asombro | Misterios del Rosario de Hoy: ¿Qué Misterios Tocan Cada Día? \| Razón y Asombro |
| `/rosario/misterios-dolorosos/` | Misterios Dolorosos del Rosario \| Razón y Asombro | Misterios Dolorosos del Rosario (Martes y Viernes): Meditación Bíblica \| Razón y Asombro |
| `/rosario/misterios-gloriosos/` | Misterios Gloriosos del Rosario \| Razón y Asombro | Misterios Gloriosos del Rosario (Miércoles y Domingos): Meditación Bíblica \| Razón y Asombro |
| `/rosario/misterios-gozosos/` | Misterios Gozosos del Rosario \| Razón y Asombro | Misterios Gozosos del Rosario (Lunes y Sábados): Meditación Bíblica \| Razón y Asombro |
| `/rosario/misterios-luminosos/` | Misterios Luminosos del Rosario \| Razón y Asombro | Misterios Luminosos del Rosario (Jueves): Meditación Bíblica \| Razón y Asombro |
| `/santos/` | Santos y Místicos \| Razón y Asombro | Santos y Místicos de la Iglesia Católica: Biografías y Peritajes \| Razón y Asombro |
| `/santos/carlo-acutis/` | San Carlo Acutis \| Razón y Asombro | San Carlo Acutis: Biografía, Milagros Eucarísticos y Canonización \| Razón y Asombro |
| `/santos/faustina-kowalska/` | Santa Faustina Kowalska \| Razón y Asombro | Santa Faustina Kowalska: Diario, Visiones y Retrato de Vilna \| Razón y Asombro |
| `/virgen-de-fatima/` | Virgen de Fátima \| Razón y Asombro | Virgen de Fátima (1917): Historia, Apariciones y Milagro del Sol \| Razón y Asombro |
| `/virgen-de-fatima/milagro-del-sol/` | El Milagro del Sol \| Razón y Asombro | El Milagro del Sol en Fátima (1917): Testimonios y Prensa Secular \| Razón y Asombro |

### 5.2 Descripciones modificadas
| Ruta | Long. B→A | Nueva `meta description` |
| :--- | :---: | :--- |
| `/biblia/esperanza-ante-el-sufrimiento/` | 151→162 | Para el cristiano, el dolor no es un absurdo ciego ni un castigo vengativo, sino un misterio atravesado por la Cruz redentora de Jesucristo. Estos ocho pasajes de |
| `/biblia/salmo-23-el-senor-es-mi-pastor/` | 147→162 | El Salmo 23 (Salmo 22 en la Vulgata latina) es el cántico bíblico de confianza más entrañable de la Sagrada Escritura. Traducido directamente de la Vulgata por el |
| `/biblia/salmo-91-oracion-de-proteccion/` | 147→152 | Salmo 91 completo (Salmo 90 en la Vulgata) de protección y confianza en Dios: texto bíblico de dominio público, significado católico y oración práctica. |
| `/ciencia-y-fe/lourdes-bureau-medical/` | 151→161 | Cómo investiga el Bureau des Constatations Médicales de Lourdes las curaciones inexplicables: los 7 criterios de Benedicto XIV, casos clínicos y límites médicos. |
| `/ciencia-y-fe/sabana-santa-de-turin/` | 154→152 | Análisis forense de la Sábana Santa de Turín: informe STURP (1978), sangre humana AB, debate del Carbono 14 (1988), revisión 2026 y modelos WAXS (2022). |
| `/ciencia-y-fe/virgen-de-guadalupe-tilma/` | 152→163 | Investigación histórica y científica de la tilma (ayate) de la Virgen de Guadalupe (1531): fibra de maguey, estudio infrarrojo de Callahan y debate sobre los ojos. |
| `/divina-misericordia/` | 151→160 | Guía completa sobre la Divina Misericordia revelada a Santa Faustina Kowalska: origen, las 5 formas de devoción, promesas del Diario y magisterio de la Iglesia. |
| `/en/shroud-of-turin/` | 144→147 | Forensic investigation of the Shroud of Turin: STURP (1978), AB blood, 1988 Carbon-14 debate, 2026 sample review, and 2022 WAXS X-ray aging models. |
| `/jesus/` | 147→150 | Las enseñanzas de Jesucristo en los Evangelios: parábolas del Buen Samaritano y del Hijo Pródigo, y Sermón de la Montaña analizados con rigor bíblico. |
| `/jesus/parabola-del-hijo-prodigo/` | 151→157 | Exégesis católica de la Parábola del Hijo Pródigo (Lucas 15, 11-32): el misterio del pecado, la metanoia de la conversión y el abrazo incondicional del Padre |
| `/jesus/sermon-de-la-montana-bienaventuranzas/` | 151→158 | Exégesis católica del Sermón de la Montaña (Mateo 5, 1-12): Jesús proclama las Bienaventuranzas como camino de santidad, paradoja evangélica y plenitud moral. |
| `/milagros-eucaristicos/` | 153→157 | Pruebas documentadas de los milagros eucarísticos de Lanciano, Buenos Aires (1996, Dr. Frederic Zugibe), Sokółka y Legnica: peritajes de miocardio y fuentes. |
| `/milagros-eucaristicos/buenos-aires/` | 153→160 | Investigación documental del signo eucarístico de Buenos Aires (1996): análisis a ciegas del Dr. Frederic Zugibe, tejido miocárdico, fuentes y estatus eclesial. |
| `/milagros-eucaristicos/legnica/` | 145→158 | Investigación histopatológica del milagro eucarístico de Legnica (2013): análisis de la Universidad Médica de Szczecin que confirman miocardio en sufrimiento. |
| `/milagros-eucaristicos/sokolka/` | 151→156 | Estudio histopatológico del milagro eucarístico de Sokółka (2008): peritajes con microscopio electrónico que revelan miocardio unido a la estructura de pan. |
| `/padre-pio/` | 151→155 | Biografía histórica de San Pío de Pietrelcina: cronología (1887–2002), los 4 peritajes médicos de sus estigmas, decretos del Santo Oficio y espiritualidad. |
| `/padre-pio/estudios-medicos-y-santo-oficio/` | 153→164 | Examen histórico de los estigmas de San Pío de Pietrelcina: peritajes de Romanelli, Bignami y Festa (1919–1920), medidas del Santo Oficio y proceso de canonización. |
| `/rosario/como-rezar/` | 152→160 | Guía completa para rezar el Santo Rosario paso a paso: orden exacto, oraciones íntegras (Credo, Padre Nuestro, Ave María, Salve, Letanías) y tabla de misterios. |
| `/rosario/misterios-de-hoy/` | 147→160 | Misterios del Rosario para hoy según el día de la semana: Gozosos, Luminosos, Dolorosos o Gloriosos con asignación litúrgica, citas bíblicas y rezo interactivo. |
| `/rosario/misterios-gozosos/` | 145→157 | Guía bíblica y teológica de los Misterios Gozosos del Santo Rosario (lunes y sábados). Textos evangélicos, frutos espirituales de cada misterio y meditación. |
| `/santos/` | 154→149 | Biografías históricas y peritajes médicos de grandes santos: San Carlo Acutis, Santa Faustina Kowalska y San Pío de Pietrelcina con rigor documental. |
| `/santos/carlo-acutis/` | 147→157 | Vida y legado de San Carlo Acutis: su catálogo de milagros eucarísticos, el milagro médico de su canonización y su sepulcro en Asís con fuentes documentadas. |
| `/virgen-de-fatima/` | 151→148 | Cronología documentada de las apariciones de la Virgen de Fátima (mayo–octubre 1917), los tres pastorcitos, el decreto de 1930 y el Milagro del Sol. |
| `/virgen-de-fatima/milagro-del-sol/` | 152→156 | Documentación del Milagro del Sol en Fátima (13 de octubre de 1917): crónica de O Século, testimonios presenciales, observaciones físicas y decreto de 1930. |

---

## 6. Tabla de páginas optimizadas

| Grupo | URL | Palabras B→A | Enfoque principal aplicado |
| :--- | :--- | :---: | :--- |
| Prioridad 1 | `/milagros-eucaristicos/buenos-aires/` | 1573→1639 | 1996 + Dr. Frederic Zugibe en `<title>`/`description`; rigor metodológico (nota pericial vs. peer-review); enlaces a Vaticano 2024, Padre Pío y Lourdes. |
| Prioridad 1 | `/padre-pio/estudios-medicos-y-santo-oficio/` | 1669→1807 | Nuevo H1/`seo_title` con *Peritajes Médicos y Decretos del Santo Oficio*; distinción hecho/fe; enlaces a `/padre-pio/`, Lourdes, Vaticano 2024, Faustina y Rosario. |
| Prioridad 1 | `/ciencia-y-fe/lourdes-bureau-medical/` | 1745→1876 | `seo_title`/`description` con protocolo y 7 criterios; nota sobre límites metodológicos del Bureau; enlaces a Vaticano 2024, Padre Pío, Guadalupe y Fátima. |
| Prioridad 2 | `/ciencia-y-fe/virgen-de-guadalupe-tilma/` | 2108→2185 | `seo_title`/`description` con *tilma / ayate / pigmentos / ojos*; enfoque neutro MX y EE. UU. hispano; enlaces a Sábana Santa, Fátima, Vaticano 2024 y Rosario. |
| Prioridad 2 | `/virgen-de-fatima/milagro-del-sol/` | 1395→1442 | Recuperada keyword **Fátima (1917)** en `<title>`; corregida errata *directly*; enlaces a hub Fátima, `/rosario/como-rezar/`, Vaticano 2024 y Guadalupe. |
| Prioridad 2 | `/ciencia-y-fe/sabana-santa-de-turin/` | 1974→2028 | Recuperadas keywords **STURP** y **Carbono 14** en `<title>`; enlaces a Buenos Aires, Lanciano, Guadalupe, Lourdes y Misterios Dolorosos. |
| Prioridad 2 (EN) | `/en/shroud-of-turin/` | 1319→1315 | Marca `Reason & Wonder`; imagen OG/Article real (`sabana-santa-completa.jpg`); `BreadcrumbList` EN válido; descripción sin corte. |
| Prioridad 2 | `/santos/carlo-acutis/` | 1217→1261 | `seo_title` con biografía, milagros eucarísticos y canonización; enlaces a `/milagros-eucaristicos/` y Padre Pío. |
| Prioridad 2 | `/biblia/salmo-91-oracion-de-proteccion/` | 1500→1526 | `seo_title`/`description` con *Salmo 91 Completo / Salmo 90 Vulgata*; interlinking entre salmos y estudios. |
| Rosario | `/rosario/como-rezar/` | 496→1649 | Guía completa para principiantes: 59 cuentas, orden, Credo, Padre Nuestro, Ave María, Gloria, Fátima, Salve Regina, Letanías Lauretanas, tabla semanal, errores y FAQs. |
| Rosario | `/rosario/` | 1038→1038 | Intención clara de herramienta interactiva; enlace desde múltiples artículos. |
| Rosario | `/rosario/misterios-de-hoy/` | 1430→1430 | Intención diaria en `<title>`; enlaces `#misterio=` limpios. |
| Rosario | `/rosario/misterios-dolorosos/` | 1567→1567 | Intención *Martes y Viernes: Meditación Bíblica*; enlace `#misterio=dolorosos` limpio. |
| Hub | `/milagros-eucaristicos/` | 395→576 | Tabla comparativa de 4 casos, anchor **Dr. Frederic Zugibe** hacia Buenos Aires, fuentes de referencia y `og:image` propio. |
| Hub | `/padre-pio/` | 300→446 | Cronología 1887–2002, los 4 peritajes, criterio editorial, enlace en Footer y `og:image` propio. |
| Hub | `/virgen-de-fatima/` | 314→472 | Las 6 apariciones de 1917, semblanza de los pastorcitos, enlace en Footer y `og:image` propio. |
| Hub | `/santos/` | 226→362 | Sección sobre proceso canónico y consulta médica, enlaces a Acutis, Faustina, Padre Pío y Lourdes, y `og:image` propio. |
| Hub | `/jesus/` | 351→451 | Guía de lectura evangélica contextualizada y `og:image` propio. |
| Hub | `/ciencia-y-fe/` | 403→432 | Eliminada frase imprecisa *tecnología satelital*; enlaces a todos los expedientes y `og:image` propio. |
| Anti-canibalización | `/biblia/el-misterio-del-sufrimiento-en-la-biblia/` | 1498→1543 | Corregidos 5 bloques Markdown literales; enlace directo a *Esperanza en el Sufrimiento* y Salmo 91. |

---

## 7. Grafo de enlaces internos antes vs. después

*(Se muestran enlaces totales recibidos, fuentes únicas globales y fuentes únicas dentro de `<main>` —excluyendo header/footer—)*

| Ruta | Total B→A | Únicas B→A | Contextuales `<main>` B→A |
| :--- | :---: | :---: | :---: |
| `/milagros-eucaristicos/buenos-aires/` | 7 → 13 | 6 → 8 | **6 → 8** |
| `/padre-pio/estudios-medicos-y-santo-oficio/` | 3 → 13 | 2 → 9 | **2 → 9** |
| `/ciencia-y-fe/lourdes-bureau-medical/` | 2 → 12 | 2 → 9 | **2 → 9** |
| `/ciencia-y-fe/virgen-de-guadalupe-tilma/` | 2 → 10 | 2 → 6 | **2 → 6** |
| `/ciencia-y-fe/criterios-vaticano-apariciones-sobrenaturales/` | 2 → 15 | 2 → 11 | **2 → 11** |
| `/virgen-de-fatima/milagro-del-sol/` | 3 → 9 | 2 → 7 | **2 → 7** |
| `/ciencia-y-fe/sabana-santa-de-turin/` | 7 → 12 | 6 → 9 | **6 → 9** |
| `/en/shroud-of-turin/` | 15 → 15 | 5 → 5 | **1 → 1** |
| `/santos/carlo-acutis/` | 5 → 15 | 5 → 9 | **5 → 9** |
| `/santos/faustina-kowalska/` | 6 → 11 | 5 → 7 | **5 → 7** |
| `/biblia/salmo-91-oracion-de-proteccion/` | 5 → 9 | 5 → 7 | **5 → 7** |
| `/biblia/salmo-23-el-senor-es-mi-pastor/` | 6 → 11 | 6 → 8 | **6 → 8** |
| `/biblia/el-misterio-del-sufrimiento-en-la-biblia/` | 47 → 50 | 46 → 46 | **1 → 4** |
| `/biblia/esperanza-ante-el-sufrimiento/` | 4 → 7 | 4 → 5 | **4 → 5** |
| `/milagros-eucaristicos/lanciano/` | 6 → 11 | 5 → 6 | **5 → 6** |
| `/milagros-eucaristicos/sokolka/` | 7 → 11 | 6 → 6 | **6 → 6** |
| `/milagros-eucaristicos/legnica/` | 6 → 7 | 5 → 5 | **5 → 5** |
| `/padre-pio/` | 2 → 49 | 2 → 46 | **2 → 2** |
| `/virgen-de-fatima/` | 94 → 143 | 46 → 46 | **2 → 3** |
| `/milagros-eucaristicos/` | 145 → 149 | 46 → 46 | **7 → 9** |
| `/rosario/` | 160 → 164 | 47 → 47 | **11 → 14** |
| `/rosario/como-rezar/` | 50 → 53 | 47 → 47 | **3 → 5** |
| `/rosario/misterios-de-hoy/` | 148 → 152 | 46 → 46 | **9 → 12** |
| `/rosario/misterios-dolorosos/` | 17 → 19 | 6 → 8 | **6 → 8** |
| `/licencia/` | 102 → 52 | 51 → 51 | **0 → 1** |

---

## 8. Resultado de pruebas y control de calidad

- **`astro check`:** `Result (91 files): 0 errors, 0 warnings, 0 hints`
- **`astro build`:** `55 page(s) built in 10.66s` (`52` URLs en `sitemap-0.xml` + `/404.html`, `/embed/rosario/`, `/parroquias/`)
- **`pagefind --site dist`:** `Indexed 2 languages (en, es), 55 pages, 7038 words`
- **`node scripts/check-licenses.mjs`:** `Éxito: 25 imagen(es) verificada(s) correctamente en LICENCIAS.md.`
- **`node scripts/check-links.mjs`:** `Éxito: 0 enlaces rotos detectados en 55 página(s) HTML.`

---

## 9. Lista de acciones pendientes (requieren tu revisión o acción manual)

1. Revisar el diff de la rama `seo/recovery-january-2027` y aprobar el `git push` / PR / merge a `main`.
2. Ejecutar la prueba visual manual del Rosario interactivo con `#misterio=dolorosos` y `#prayer=coronilla` en un navegador real / preview de Cloudflare antes de fusionar.
3. Aplicar manualmente la guía de GA4 en [2026-12-28-plan-autoridad-etica-y-ga4.md](./2026-12-28-plan-autoridad-etica-y-ga4.md): renombrar propiedad a `Razón y Asombro`, marcar `rosary_start`, `rosary_complete` y `donation_click` como Eventos Clave, y activar filtro de IP interna (48 h en modo Prueba).
4. Revisar, personalizar y autorizar el envío de los primeros correos de difusión pastoral (no enviados).
5. Habilitar si lo deseás la automatización semanal **Auditoría SEO Semanal — Razón y Asombro** (viernes 19:00 Argentina).
6. Validar **en vivo tras el despliegue** las URLs `/milagros-eucaristicos/buenos-aires/`, `/en/shroud-of-turin/` y `/rosario/como-rezar/` con Google Rich Results Test y verificar cabecera `X-Robots-Tag: noindex, follow` en `/LICENCIAS.md`.

---

## 10. Plan de despliegue seguro

1. **Revisión local:** `git diff main..seo/recovery-january-2027` o `npm run preview` probando navegación, `/rosario/#misterio=dolorosos`, `/en/interactive-rosary/#prayer=coronilla`, `/en/shroud-of-turin/` y `/rosario/como-rezar/`.
2. **Push y PR:** Subir la rama `seo/recovery-january-2027` a GitHub, abrir Pull Request hacia `main` y comprobar que el workflow CI (Node 22) pase en verde.
3. **Preview de Cloudflare Workers:** Validar la URL de vista previa (cabeceras HTTP, `X-Robots-Tag` en `/LICENCIAS.md`, `og:image`, enlaces `#`).
4. **Merge a `main` y deploy:** Fusionar solo tras aprobación y verificar despliegue en `https://razonyasombro.com/`.
5. **Chequeo post-deploy inmediato:** Confirmar `200 OK` en `/`, `/milagros-eucaristicos/buenos-aires/`, `/en/shroud-of-turin/`, `/rosario/como-rezar/`; confirmar `X-Robots-Tag: noindex` en `/LICENCIAS.md`; probar Rich Results Test y enviar sitemap solo si fuera necesario (ya está activo y leído correctamente).
6. **Rollback rápido:** Si aparece cualquier problema funcional, revertir el merge en GitHub (`git revert -m 1 <merge_sha>`), ya que `main` @ `72472ea` permanece intacto.

---

## 11. Tablero de métricas a revisar a los 7, 14 y 28 días

> **Regla analítica:** En GA4 mantener siempre separadas las dimensiones **Grupo de canales principal de la sesión** (donde `Organic Search` = `23` sesiones en 90d) y **Fuente / medio de la sesión** (donde `google / organic` = `17` sesiones en 90d).

| Métrica / Fuente | Línea base (`2026-12-28`) | Revisión 7 días | Revisión 14 días | Revisión 28 días |
| :--- | :--- | :--- | :--- | :--- |
| **GSC — Impresiones (7d / 28d)** | `127` (7d) / `322` (28d) | Tendencia vs `127` | Confirmar consolidación | Meta: `> 450–600` (28d) |
| **GSC — Clics orgánicos (7d / 28d)** | `0` (7d) / `0` (28d) | Primeros clics en Top 10 | `≥ 2–5` clics / semana | Clics recurrentes semanales |
| **GSC — Posición media global** | `55,4` (7d) / `53,6` (28d) | Sin caída anómala | Baja progresiva | `< 45` |
| **GSC — URLs Prioridad 1** (`buenos-aires`, `padre-pio`, `lourdes`) | Pos `8,0` / `11,7` / `9,8` (90d) | Verificar re-rastreo | Mejora en CTR / impr | Top 5–10 con clics |
| **GSC — `frederick zugibe`** | `24` impr, pos `5,9` (en hub) | ¿Qué URL rankea? | Traspaso hacia `/buenos-aires/` | Clics desde Top 5 |
| **GSC — `/en/shroud-of-turin/` y `guadalupe-tilma`** | Pos `5,5` (2 impr) / `17,8` (39 impr) | Sin errores EN | Subida en `tilma`/`ayate` | Entradas a Top 10 |
| **GSC — `/LICENCIAS.md` y `?misterio=`/`?prayer=`** | `2` sin indexar + `42` alt. canonical | Confirmar `noindex` en vivo | Reducción de rastreo parametrizado | `LICENCIAS.md` fuera de índice |
| **GA4 — `google / organic` (Fuente/medio)** | `2` ses (28d) / `17` ses (90d), `88,24 %` int | Mantener > 70 % interacción | Crecimiento gradual | `> 10–20` ses/28d |
| **GA4 — `Organic Search` (Grupo de canales)** | `8` ses (28d) / `23` ses (90d) | Reportar por separado | Reportar por separado | Reportar por separado |
| **GA4 — `rosary_start` / `rosary_complete`** | `17` / `4` (90d), `0` Key Events | Key Events activos | Medir tasa de finalización | Embudo limpio sin IP propia |
| **GSC — Dominios de referencia externos** | `1` referido real en GA4 (`aocr.org`) | Primeros contactos enviados | Primeras respuestas | Primeros `3–5` enlaces reales |
