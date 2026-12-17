# DESIGN.md — RKS (Estándar Editorial & Cinético 2026 · Estilo Antigravity)

## Dirección Visual
- **Compañía / Marca:** **RKS**
- **Lenguaje:** Estética editorial de alta gama inspirada en `antigravity.google` y Apple Fluid Interfaces — lienzo **Blanco Galería (`#FFFFFF`)** y **Alabastro (`#F7F6FB`)**, tipografía monumental en **Negro Obsidiana (`#0A0A0F`)**, arquitectura **Double-Bezel concéntrica (`28px / 20px`)**, barra de navegación flotante **Fluid Island** y botones pill con patrón **Button-in-Button**.
- **Anti-patrones eliminados:** Cero estética cliché de "sitio genérico de IA" (sin fondo negro con neón morado, sin badges con punto brillante arriba del H1, sin texto en gradiente, sin etiquetas *eyebrow* en mayúsculas sobre títulos).

## Paleta Oficial Bloqueada
| Rol | Token | Valor | Uso |
|---|---|---|---|
| **Principal (Morado Real RKS)** | `--purple-primary` | `#6D28D9` / `#7C3AED` / `#5B21B6` | Anillo cinético 3D del Hero, botón CTA principal, métricas de impacto y estados activos |
| **Secundario (Negro Obsidiana)** | `--ink-black` | `#0A0A0F` | Tipografía monumental, botón de cabecera, tabs activos, módulo arquitectónico Paquete 2 y caja de resultados ROI |
| **Terciario (Blanco Galería / Alabastro)** | `--bg-ground` / `--bg-alabaster` | `#FFFFFF` / `#F7F6FB` / `#EFEDF6` | Lienzo principal, macro-espacios en blanco y carcasa Double-Bezel |

## Motor Cinético del Homepage (`#rks-antigravity-canvas`)
- **Alta visibilidad sobre Blanco Galería:** 340 trazos vectoriales y nodos (160 en móvil) en morado real (`#6D28D9`, `#7C3AED`, `#4C1D95`, `#8B5CF6`) y negro obsidiana (`#0A0A0F`) dispuestos en un anillo escultórico 3D que orbita y respira continuamente alrededor del titular.
- **Interactividad física real:** Repulsión magnética + vórtice tangencial de `250px` al pasar el cursor, orientación dinámica de cada trazo según su vector de velocidad, retorno elástico con resorte amortiguado y onda expansiva radial al hacer clic en el Hero.
- **Accesibilidad:** Pausa automática fuera del viewport (`IntersectionObserver`) y constelación estática bajo `prefers-reduced-motion: reduce`.
