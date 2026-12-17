# CONTEXTO_CHAT.md — Traspaso completo del proyecto RKS

Este archivo resume el brief, el rediseño completo estilo **Antigravity** para **RKS** y los pendientes para continuar desde cualquier computadora.

---

## 1. Identidad y Rediseño Solicitado por el Usuario
- **Compañía / Marca:** **RKS**
- **Inspiración visual del Homepage:** `antigravity.google` — homepage minimalista cinético con campo interactivo de partículas ingrávidas en HTML5 Canvas (`#rks-antigravity-canvas`) con repulsión suave al cursor, tipografía monumental centrada, botones pill (`9999px`), superficies limpias de alto contraste y pie monumental `RKS`.
- **Paleta oficial RKS:**
  - **Principal:** Morado RKS (`#7C3AED` / `#8B5CF6` / `#A78BFA`)
  - **Secundario:** Negro Obsidiana (`#08080C` / `#101018` / `#161622`)
  - **Terciario (elegido estratégicamente):** Platino Hielo (`#F4F4F7` / `#D8D8E3` / `#A8A8BC`) para contraste tipográfico AAA y botones secundarios nítidos.
- **Alcance completado:** Se rediseñó tanto el **homepage** como **todas las secciones inferiores** (UVP, Paquetes 1 y 2, Impacto + Simulador ROI, Casos por industria en México, Metodología 90 días, Diagnóstico express y Footer monumental) al nuevo sistema visual y nombre **RKS**.

## 2. Arquitectura Técnica (Optimizada para Hostinger)
- `index.html`, `styles.css`, `app.js` en Vanilla ES6 sin frameworks pesados.
- Motor de partículas `#rks-antigravity-canvas` a 60 fps con soporte `devicePixelRatio`, pausa automática fuera de viewport y respaldo estático bajo `prefers-reduced-motion: reduce`.
- Fotografía editorial en `.webp` ultraligero (`assets/images/`) + `.htaccess` (HTTPS 301, HSTS, Gzip, caché 1 año), `robots.txt` y `sitemap.xml` apuntando a `rks.mx`.

## 3. Pendientes de Personalización Antes de Publicar en Hostinger
1. Confirmar dominio final (actualmente `https://rks.mx`) y correo (`contacto@rks.mx`) en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
2. Configurar `FORM_ENDPOINT` en `app.js` (línea 11) con Formspree, webhook de Make/n8n o script PHP SMTP de Hostinger.
3. Reemplazar los 4 escenarios ilustrativos en `#casos` cuando existan casos de clientes reales de RKS.
4. (Opcional) Si el usuario quiere iterar páginas secundarias o añadir más bloques estilo Antigravity (p. ej. demostración interactiva de agente o subpáginas de Paquete 1 / Paquete 2), partir de los tokens en `DESIGN.md` y `styles.css`.
