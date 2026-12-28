# Fase Cero — Estado Inicial y Sincronización del Repositorio

**Fecha:** 28 de diciembre de 2026  
**Carpeta de trabajo:** `c:\Users\carri\OneDrive\Documentos\mi pagina web cristiana`  
**Repositorio remoto:** `https://github.com/andrescarrizo1/sitio-catolico.git`  
**Commit base de `origin/main`:** `72472ea4b3ffecb410faa9d367d0db66a4e72e18` (`ci: actualizar Node.js de 20 a 22 en workflows de GitHub Actions para Astro 7`)  
**Rama de trabajo creada:** `seo/recovery-january-2027`

## 1. Estado previo detectado
- La carpeta de trabajo local **no tenía repositorio Git propio** (`.git` inexistente; `git status` apuntaba al directorio padre `OneDrive\Documentos`).
- Comparativa contra `origin/main` (`72472ea`): `20` archivos idénticos, `86` distintos, `316` faltantes en local y **`3` archivos exclusivos locales**:
  1. `.env` (`66` bytes) — preservado y protegido por `.gitignore`.
  2. `proyecto_backup.zip` (`15.997.925` bytes) — preservado y excluido localmente en `.git/info/exclude`.
  3. `reports/seo/2026-12-28-auditoria-seo-razon-y-asombro.md` (`65.287` bytes) — preservado e incluido en el Commit 1.

## 2. Respaldo y sincronización segura
- **Respaldo previo completo (sin `node_modules`, `dist`, `.astro`):**  
  `C:\Users\carri\.gemini\antigravity\brain\6c19dad6-d4bc-4d5e-bfc3-eba57b574f64\scratch\backup-local-pre-sync-2026-12-28`
- Los 3 archivos exclusivos locales fueron verificados antes y después de sincronizar `main` con `origin/main`.
- Se creó la rama **`seo/recovery-january-2027`** partiendo exactamente de `72472ea`.
- No se realizó `git push` ni ningún despliegue a producción.

## 3. Verificación base (`main` @ `72472ea`)
- **Node / npm:** `v24.12.0` / `11.6.2`
- **`npm ci`:** correcto (`350` paquetes).
- **`npm run build` (`astro check && astro build && pagefind --site dist`):**
  - `astro check`: `91 files`, **`0 errors, 0 warnings, 0 hints`**.
  - `astro build`: **`55` páginas** construidas (`52` en `sitemap-0.xml` + `/404.html`, `/embed/rosario/`, `/parroquias/`).
  - `pagefind`: `55` páginas indexadas en `es` y `en` (`6963` palabras).

## 4. Línea base técnica de `dist/` (antes de editar)
| Chequeo | Valor base |
| :--- | ---: |
| URLs en `sitemap-0.xml` | `52` |
| Páginas faltantes / canonicals incorrectas | `0` / `0` |
| `<h1>` con asteriscos literales `*` | `1` (`/biblia/el-misterio-del-sufrimiento-en-la-biblia/`) |
| Errores de sintaxis JSON-LD | `0` |
| URLs con `favicon.svg` en JSON-LD | `52` |
| `BreadcrumbList` incompletos (sin `item`) | `2` (`/en/shroud-of-turin/`, `/en/divine-mercy-chaplet/`) |
| JSON-LD duplicado (`Organization`/`WebSite`) | `1` (`/en/`) |
| Páginas usando `og-default.jpg` | `24` |
| Páginas emitiendo `og:locale:alternate` | `52` (incluye `47` monolingües) |
| Enlaces internos con query params (`?misterio=`, `?prayer=`) | `9` |
| Enlaces internos hacia `.md` (`/LICENCIAS.md`) | `1` (desde `/metodologia/`) |
| Enlaces internos rotos | `0` |

## 5. Nota sobre métricas de referencia (GSC / GA4)
- **GSC (`sc-domain:razonyasombro.com`):** 7d `127` impr / `0` clics / pos `55,4` (vs `34` impr / `0` clics / pos `56,8` prev); 28d `322` impr / `0` clics / pos `53,6`; 90d `995` impr / `13` clics / pos `38,3`.
- **GA4 (`420470819` / `G-H1RZ545XS3`):** 28d `52` sesiones; 90d `203` sesiones (`171` en canal `Direct` con fuerte componente sospechoso; `23` en grupo de canal `Organic Search` frente a `17` específicamente en fuente/medio `google / organic`); `rosary_start` = `17`, `rosary_complete` = `4`, `0` eventos clave configurados. *(Las agrupaciones "grupo de canales" y "fuente/medio" se mantienen diferenciadas: `Organic Search` incluye Bing, DuckDuckGo y Yahoo además de Google).*
