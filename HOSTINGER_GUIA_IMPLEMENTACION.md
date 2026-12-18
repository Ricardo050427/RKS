# Guía de Implementación RKS en Hostinger (2026)

Esta guía te permite publicar el sitio web oficial de **RKS** (con el Homepage Topográfico 3D aprobado) en **Hostinger**.

---

## 1. Personalización rápida antes de publicar
1. **Dominio y correo:** verifica o reemplaza `https://rks.mx` y `contacto@rks.mx` en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
2. **Envío del formulario de diagnóstico:** abre `app.js` línea 11 y sustituye `const FORM_ENDPOINT = null;` por tu endpoint real (Formspree, webhook Make/n8n o PHP SMTP en Hostinger).
3. **Casos de éxito:** actualiza los 4 escenarios representativos en `#casos` (`index.html`) cuando tengas casos firmados de clientes reales.

---

## 2. Opción A (Recomendada): Hostinger Web Hosting (`public_html/`)
1. En **hPanel ➔ Sitios web ➔ Administrar ➔ Archivos ➔ Administrador de archivos**, abre `public_html/`.
2. Sube los archivos de producción:
   - `index.html`, `styles.css`, `app.js`
   - `.htaccess`, `robots.txt`, `sitemap.xml`
   - Carpeta `assets/` (imágenes `.webp` y respaldos `.jpg`)
   *(No es necesario subir `hero-lab.html` ni los archivos `.md` a producción.)*
3. Verifica en **Avanzado ➔ Certificado SSL** que **Forzar HTTPS** esté activo y habilita **LiteSpeed Cache** + **Brotli** en **Rendimiento**.

---

## 3. Opción B: Paleta Oficial para Hostinger Website Builder
- **Principal (Morado RKS):** `#7C3AED` / `#8B5CF6` / `#A78BFA`
- **Secundario (Negro Obsidiana):** `#060609` (fondo) y `#0E0E15` / `#14141E` (superficies)
- **Terciario (Platino):** `#F4F4F7` (títulos y botón CTA principal) y `#D4D4E0` (párrafos)
- **Tipografías:** `Schibsted Grotesk` (títulos), `Source Sans 3` (cuerpo) y `JetBrains Mono` (cifras tabulares)
- **Hero Topográfico 3D:** en Hostinger Builder incrusta `<canvas id="rks-topographic-canvas">` y `initTopographicMesh()` mediante **Código Embebido (Embed Code)** para conservar el relieve 3D a 60 fps.
