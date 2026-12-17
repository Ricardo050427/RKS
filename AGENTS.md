# AGENTS.md — Instrucciones para Antigravity en este repositorio

Si estás continuando este proyecto en una nueva computadora o en una nueva conversación de Antigravity, lee primero en este orden:

1. `CONTEXTO_CHAT.md` — Brief original del usuario, estado actual del proyecto, pruebas realizadas y pendientes por personalizar.
2. `PRODUCT.md` — Tono B2B, propuesta única de valor, secciones obligatorias, SEO local (México) y supuestos editables.
3. `DESIGN.md` — Sistema de diseño corporativo 2026, paleta bloqueada, tipografía, geometría y reglas de microinteracciones.
4. `HOSTINGER_GUIA_IMPLEMENTACION.md` — Despliegue en Hostinger (`public_html/` con LiteSpeed o Hostinger Website Builder).

## Reglas no negociables al editar este proyecto
- **Tema claro bloqueado:** Mantener el fondo arquitectónico `#FAFBF9` / `#FFFFFF` / `#F1F5F8` y el acento único `#0B4F6C` (Azul Petróleo Ejecutivo). Nunca introducir modo oscuro parcial, degradados púrpuras/neón ni texto con gradiente.
- **Cero estética genérica de IA:** No agregar etiquetas *eyebrow* en mayúsculas sobre encabezados, no usar tarjetas idénticas de 3 columnas con íconos genéricos, no usar emojis como íconos ni capturas falsas construidas con `<div>`.
- **CTA consistente:** Mantener una sola etiqueta de intención principal (`Agendar Diagnóstico Gratuito`) en cabecera, hero, paquetes y formulario.
- **Rendimiento para Hostinger:** Cero frameworks pesados en runtime; mantener HTML/CSS/Vanilla JS ligero, imágenes en `.webp` con respaldo `.jpg`, propiedades animadas únicamente en GPU (`transform`, `opacity`), `@media (hover: hover) and (pointer: fine)` y `@media (prefers-reduced-motion: reduce)`.
- **Idioma y mercado:** Español de México (`es-MX`), cifras en MXN y referencia de privacidad conforme a la LFPDPPP.
