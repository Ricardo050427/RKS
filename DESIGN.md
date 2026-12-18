# DESIGN.md — RKS (Sistema Editorial Topográfico 3D · Versión Aprobada)

## Dirección Visual
- **Compañía / Marca:** **RKS**
- **Lenguaje:** Minimalismo arquitectónico en **Negro Obsidiana (`#060609`)** liderado por el **Homepage Topográfico 3D (Opción 1 original aprobada)** — una malla de puntos en perspectiva inclinada que se eleva al paso del cursor formando crestas en relieve con líneas topográficas sutiles en **Morado RKS (`#7C3AED` / `#8B5CF6`)** y cumbres en **Platino (`#F4F4F7`)**.
- **Anti-patrones eliminados:** Cero halos/glows difusos de neón sobre oscuro, cero badges brillantes arriba del `H1`, cero texto con gradiente, cero etiquetas *eyebrow* en mayúsculas sobre títulos y cero tarjetas anidadas innecesarias.

## Paleta Oficial Bloqueada
| Rol | Token | Valor | Uso |
|---|---|---|---|
| **Principal (Morado RKS)** | `--purple-main` / `--purple-vivid` | `#7C3AED` / `#8B5CF6` / `#A78BFA` | Relieve topográfico 3D, cápsula circular dentro del CTA principal, pestañas activas, sliders y métricas clave |
| **Secundario (Negro Obsidiana)** | `--bg-black` / `--bg-surface` | `#060609` / `#0E0E15` / `#14141E` | Fondo principal, superficies mecanizadas con borde superior sutil (`inset 0 1px 0 rgba(255,255,255,0.06)`) |
| **Terciario (Platino Puro)** | `--platinum` / `--platinum-200` | `#F4F4F7` / `#D4D4E0` / `#9F9FB4` | Tipografía monumental de contraste AAA, píldora CTA principal (`#F4F4F7` con texto negro y flecha morada) |

## Motor Topográfico 3D (`#rks-topographic-canvas` en `app.js`)
- Malla original aprobada (`62×40` escritorio, `34×26` móvil; `camY: 235`, `camZ: 540`, `fov: min * 1.08`, `planeD: 1050`).
- Campana gaussiana con física de resorte (`0.11` / amortiguamiento `0.82`) que deja estela escultórica suave, líneas topográficas finas solo en las zonas elevadas y ondas expansivas al hacer clic.
- Pausa automática fuera del viewport (`IntersectionObserver`) y fotograma estático bajo `prefers-reduced-motion: reduce`.
