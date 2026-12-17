# AGENTS.md — Instrucciones para Antigravity en el repositorio RKS

Si estás continuando este proyecto en una nueva computadora o en una nueva conversación de Antigravity, lee primero en este orden:

1. `CONTEXTO_CHAT.md` — Brief original, rediseño RKS estilo Antigravity, estado actual y pendientes por personalizar.
2. `PRODUCT.md` — Tono B2B, propuesta única de valor, secciones obligatorias y SEO local (México).
3. `DESIGN.md` — Paleta bloqueada (Morado `#7C3AED` + Negro Obsidiana `#08080C` + Platino Hielo `#F4F4F7`), geometría pill y física del canvas hero.
4. `HOSTINGER_GUIA_IMPLEMENTACION.md` — Despliegue en Hostinger (`public_html/` con LiteSpeed o Hostinger Website Builder).

## Reglas no negociables al editar RKS
- **Marca:** La compañía se llama **RKS**.
- **Paleta bloqueada:** Tema oscuro unificado en Negro Obsidiana (`#08080C` / `#101018`), Morado principal (`#7C3AED` / `#8B5CF6` / `#A78BFA`) y Platino Hielo terciario (`#F4F4F7` / `#D8D8E3`). No mezclar secciones blancas ni introducir un cuarto color arbitrario.
- **Estilo Antigravity sin clichés baratos:** Conservar el campo interactivo de partículas en el hero (`#rks-antigravity-canvas`), botones pill (`9999px`), paneles `16px`, cero texto con gradiente, cero etiquetas *eyebrow* en mayúsculas sobre títulos y cero capturas falsas de `<div>`.
- **CTA consistente:** Una sola etiqueta de acción principal (`Agendar Diagnóstico Gratuito`).
- **Rendimiento para Hostinger:** Cero frameworks pesados en runtime; mantener HTML/CSS/Vanilla JS ligero, `.webp` con respaldo `.jpg`, animaciones GPU (`transform`, `opacity`), `@media (hover: hover) and (pointer: fine)` y `@media (prefers-reduced-motion: reduce)`.
