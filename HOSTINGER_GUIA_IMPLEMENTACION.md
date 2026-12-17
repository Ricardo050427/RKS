# Guía de Implementación RKS en Hostinger (2026)

Esta guía te permite publicar el sitio web de **RKS** en **Hostinger** bajo dos modalidades: **Opción A (Publicación directa en `public_html/` — recomendada para conservar el canvas interactivo estilo Antigravity a 60 fps y máxima velocidad)** y **Opción B (Hostinger Website Builder)**.

---

## 1. Personalización rápida antes de publicar
1. **Dominio y correo:** verifica o reemplaza `https://rks.mx` y `contacto@rks.mx` en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
2. **Envío del formulario de diagnóstico:** abre `app.js` línea 11 y sustituye `const FORM_ENDPOINT = null;` por tu endpoint real (Formspree, webhook Make/n8n o PHP SMTP en Hostinger).
3. **Casos de éxito:** actualiza los 4 escenarios representativos en `#casos` (`index.html`) cuando tengas casos firmados de clientes de RKS.

---

## 2. Opción A (Recomendada): Hostinger Web Hosting (`public_html/`)
1. En **hPanel ➔ Sitios web ➔ Administrar ➔ Archivos ➔ Administrador de archivos**, abre `public_html/`.
2. Sube el contenido del repositorio (`index.html`, `styles.css`, `app.js`, `.htaccess`, `robots.txt`, `sitemap.xml` y la carpeta `assets/`).
3. Verifica en **Avanzado ➔ Certificado SSL** que **Forzar HTTPS** esté activo.
4. En **Rendimiento ➔ Caché**, activa **LiteSpeed Cache** y compresión **Brotli**.

---

## 3. Opción B: Paleta y Mapeo en Hostinger Website Builder
Si administras páginas adicionales desde **Hostinger Website Builder**, usa exactamente los tokens oficiales de **RKS**:
- **Principal (Morado RKS):** `#7C3AED` (Hover `#6D28D9`, resaltado `#A78BFA`)
- **Secundario (Negro Obsidiana):** `#08080C` (fondo) y `#101018` / `#161622` (paneles)
- **Terciario (Platino Hielo):** `#F4F4F7` (títulos y botón secundario sólido) y `#D8D8E3` (párrafos)
- **Tipografías Google Fonts:** `Schibsted Grotesk` (títulos), `Source Sans 3` (cuerpo) y `JetBrains Mono` (cifras tabulares)
- **Botones globales:** Forma pill (`9999px`), texto en una sola línea `Agendar Diagnóstico Gratuito`.
- **Hero estilo Antigravity:** Si usas el Builder, incrusta el bloque `<section class="hero-antigravity">` + `initAntigravityCanvas()` mediante el elemento **Código Embebido (Embed Code)** para mantener la física interactiva de partículas.

---

## 4. SEO Local México en Hostinger
- **Idioma:** `es-MX`
- **Título SEO:** `RKS | Consultoría IA PyMEs México, Automatización de Procesos y Control de Inventario a Medida`
- **Meta descripción:** `RKS: Consultoría de automatización de procesos empresariales e Inteligencia Artificial para PyMEs en México. Modernización BI, tableros ejecutivos y control de inventario a medida con ROI en 90 días.`
- Envía `https://rks.mx/sitemap.xml` en **Google Search Console** y valida el JSON-LD en **Google Rich Results Test**.
