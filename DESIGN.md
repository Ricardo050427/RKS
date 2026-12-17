# DESIGN.md — RKS (Estándar Corporativo 2026 · Inspiración Antigravity)

## Dirección Visual
- **Compañía / Marca:** **RKS**
- **Lenguaje:** Estética minimalista cinética inspirada en `antigravity.google` — profundidad arquitectónica en tema oscuro unificado, campo interactivo de partículas sin gravedad en el homepage, botones pill de precisión, tipografía geométrica monumental y fotografía editorial real enmarcada con limpieza.
- **Anti-patrones excluidos:** Sin texto en gradiente, sin etiquetas *eyebrow* en mayúsculas sobre títulos, sin tarjetas idénticas de 3 columnas con íconos genéricos, sin capturas falsas de `<div>`, sin inversión brusca a secciones blancas a mitad de página.

## Paleta Bloqueada (Morado + Negro + Platino Hielo)
| Rol | Token | Valor | Uso y Contraste |
|---|---|---|---|
| **Principal (Morado RKS)** | `--purple-500` | `#7C3AED` | Botones CTA principales, pestañas activas, barra de slider (5.7:1 con blanco) |
| **Principal luminoso** | `--purple-300` | `#A78BFA` | Resaltado tipográfico en Hero, métricas clave e íconos (> 7.2:1 sobre negro) |
| **Secundario (Negro Obsidiana)** | `--bg-ground` | `#08080C` | Fondo principal de la página y canvas cinético |
| **Secundario elevado** | `--bg-surface` / `--bg-elevated` | `#101018` / `#161622` | Paneles de paquetes, simulador ROI, casos de éxito y formulario |
| **Terciario (Platino Hielo)** | `--platinum-100` | `#F4F4F7` | Títulos principales, botones secundarios de alto contraste y acentos metálicos (> 17:1) |
| **Terciario medio** | `--platinum-200` / `--platinum-300` | `#D8D8E3` / `#A8A8BC` | Cuerpo de texto y metadatos secundarios (> 7.5:1 WCAG AAA/AA) |
| **Validación semántica** | `--state-success` / `--state-error` | `#34D399` / `#F87171` | Exclusivo para retroalimentación inline del formulario |

## Tipografía y Geometría
- **Display:** `Schibsted Grotesk` (500, 600, 700), `h1` hasta `4.2rem` con tracking `-0.036em`.
- **Cuerpo:** `Source Sans 3` (400, 500, 600), `16px`, `line-height: 1.6`.
- **Cifras tabulares:** `JetBrains Mono` restringido a métricas de impacto, simulador ROI y periodos (`tabular-nums`).
- **Radios bloqueados:** Botones y pestañas `9999px` (pill), paneles y contenedores `16px`, campos de formulario `10px`.

## Interacción Firma (Homepage Antigravity)
- **Canvas HTML5 (`#rks-antigravity-canvas`):** 65–185 micro-partículas (puntos y trazos vectoriales en morado RKS y platino) con deriva ascendente sin gravedad, repulsión orgánica al cursor con resorte amortiguado, escalado DPR nítido, pausa automática fuera de viewport y versión estática bajo `prefers-reduced-motion: reduce`.
- **Pie monumental:** Marca tipográfica `RKS` de gran formato anclando el cierre de la página.
