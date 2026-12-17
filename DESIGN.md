# DESIGN.md — Vértice Operativo (Estándar Corporativo 2026)

## Dirección Visual
- **Lenguaje:** Minimalismo arquitectónico corporativo en tema claro unificado, calibrado para tomadores de decisiones B2B en México (directores generales, gerentes de operaciones, dueños de PyMEs).
- **Escena física:** Oficina ejecutiva mexicana con luz natural de día; lectura rápida, alta autoridad, cero ornamentos de IA genérica.
- **Anti-patrones excluidos:** Sin degradados púrpuras/neón, sin texto en gradiente, sin etiquetas *eyebrow* en mayúsculas sobre cada título, sin tarjetas idénticas de 3 columnas con íconos genéricos, sin capturas falsas construidas con `<div>`, sin inversión brusca a modo oscuro.

## Sistema de Color (Tema Claro Bloqueado)
| Token | Valor | Rol y Contraste |
|---|---|---|
| `--bg-ground` | `#FAFBF9` | Fondo principal de página |
| `--bg-surface` | `#FFFFFF` | Paneles interactivos, tarjetas de contenido y formulario |
| `--bg-subtle` | `#F1F5F8` | Separación de secciones editoriales (UVP, Paquete 2, Casos) |
| `--bg-accent-soft` | `#E8F2F6` | Resaltado suave del resultado de calculadora y etiquetas de paquete |
| `--ink-primary` | `#0F172A` | Títulos y texto principal (> 15:1 sobre claro) |
| `--ink-secondary` | `#334155` | Cuerpo de texto (> 9:1 sobre claro) |
| `--ink-muted` | `#4B5B6D` | Notas de apoyo y metadatos (> 6:1 WCAG AA) |
| `--accent` | `#0B4F6C` | Acento único bloqueado: Azul Petróleo Ejecutivo (8.9:1 con texto blanco) |
| `--state-success` | `#0F6B50` | Validación inline de formularios y confirmación |
| `--state-error` | `#B42318` | Mensajes de error accesibles en formularios |

## Tipografía
- **Display y Títulos:** `Schibsted Grotesk` (500, 600, 700), tracking `-0.032em` en `h1`, `text-wrap: balance`.
- **Cuerpo:** `Source Sans 3` (400, 500, 600), base `16px`, `line-height: 1.6`, medida controlada (`56–68ch`).
- **Datos numéricos tabulares:** `JetBrains Mono` restringido exclusivamente a cifras de impacto, sliders y métricas (`font-variant-numeric: tabular-nums`).

## Geometría, Microinteracciones y Movimiento
- **Radios bloqueados:** `6px` en controles interactivos (`button`, `input`, pestañas) y `8px` en contenedores y marcos fotográficos.
- **Curvas de precisión:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- **Reglas de rendimiento y accesibilidad:**
  - Solo propiedades GPU (`transform`, `opacity`) sin `transition: all`.
  - Interacciones `:hover` condicionadas a `@media (hover: hover) and (pointer: fine)`.
  - Soporte completo para `@media (prefers-reduced-motion: reduce)` y `@media (prefers-reduced-transparency: reduce)`.
  - Superficies nativas personalizadas (`::selection`, `caret-color`, `:focus-visible`, `scrollbar-color`).
  - Momentos interactivos con propósito funcional: indicador deslizante GPU en pestañas de Paquetes y Casos de Éxito, Simulador interactivo de Ahorro Operativo con precarga en 1 clic hacia el formulario, y validación inline <100ms.
