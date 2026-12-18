# CONTEXTO_CHAT.md — Traspaso completo del proyecto RKS

## 1. Estado Actual Aprobado (Homepage Topográfico 3D + Sitio Completo RKS)
- **Compañía:** **RKS** (consultoría B2B en automatización e IA aplicada para PyMEs en México).
- **Decisión visual aprobada por el usuario:**
  - Se eligió la **Opción 1 original (Topográfico 3D)** del laboratorio `hero-lab.html` — malla de puntos en perspectiva sobre fondo **Negro Obsidiana (`#060609`)** con relieve interactivo en **Morado RKS (`#7C3AED` / `#8B5CF6`)** y crestas **Platino (`#F4F4F7`)**.
  - Se restauró exactamente la calibración original en `hero-lab.html` y se integró en el sitio oficial (`index.html`, `styles.css`, `app.js`).
  - Se rediseñó toda la página inferior (UVP, Paquete 1 `RKS Analytics`, Paquete 2 `RKS Operations`, Impacto + Simulador ROI MXN, 4 Casos por industria en México, Metodología 90 días, Formulario de Diagnóstico y Footer Monumental `RKS`) en total armonía con el homepage: negro obsidiana limpio, superficies grafito con `inset` sutil, píldoras CTA en platino con cápsula circular morada y cero glows artificiales de IA.

## 2. Pendientes de Personalización Antes de Publicar en Hostinger
1. Confirmar dominio (`https://rks.mx`) y correo (`contacto@rks.mx`) en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
2. Configurar `FORM_ENDPOINT` en `app.js` (línea 11) con Formspree, webhook Make/n8n o PHP SMTP de Hostinger.
3. Sustituir los 4 escenarios ilustrativos en `#casos` cuando haya casos firmados de clientes reales de RKS.
4. Al subir a `public_html/` en Hostinger, omitir `hero-lab.html` (es solo referencia de laboratorio; ya lleva `noindex`).
