# CONTEXTO_CHAT.md — Traspaso completo del proyecto RKS

## 1. Evolución y Estado Actual (v3 — Editorial Galería + Cinética 3D Antigravity)
- **Compañía:** **RKS** (consultoría B2B en automatización e IA aplicada para PyMEs en México).
- **Rediseño definitivo aplicado:**
  - Se eliminó por completo la estética oscura con glow morado (percibida como "muy IA").
  - Se adoptó la estética editorial de alta gama de `antigravity.google` + Apple Fluid Interfaces + Double-Bezel Craft (`high-end-visual-design`, `apple-design`, `emil-design-eng`, `impeccable`):
    - **Terciario (Lienzo):** Blanco Galería (`#FFFFFF`) y Alabastro (`#F7F6FB`) con macro-espacios en blanco.
    - **Secundario:** Negro Obsidiana (`#0A0A0F`) en tipografía monumental, navegación, pestañas activas, módulo técnico del Paquete 2 y tablero de resultados ROI.
    - **Principal:** Morado Real RKS (`#6D28D9` / `#7C3AED` / `#5B21B6`) en el anillo cinético 3D, CTA principal Button-in-Button y acentos de alto impacto.
  - **Animación Hero mejorada (`app.js`):** 340 trazos y nodos vectoriales en morado y negro orbitando y respirando en un anillo escultórico 3D con repulsión magnética + vórtice de `250px` al cursor, orientación por vector de velocidad y onda expansiva al clic.

## 2. Pendientes de Personalización Antes de Publicar en Hostinger
1. Confirmar dominio (`https://rks.mx`) y correo (`contacto@rks.mx`) en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
2. Configurar `FORM_ENDPOINT` en `app.js` (línea 15) con Formspree, webhook Make/n8n o PHP SMTP de Hostinger.
3. Sustituir los 4 escenarios ilustrativos en `#casos` cuando haya casos firmados de clientes reales de RKS.
