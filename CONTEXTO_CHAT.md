# CONTEXTO_CHAT.md — Traspaso completo del proyecto RKS

Este archivo resume todo el contexto, decisiones de diseño y trabajo completado en la sesión original para que puedas retomar exactamente donde nos quedamos desde cualquier otra computadora en Antigravity.

---

## 1. Objetivo y Brief Original del Usuario

Crear un sitio web profesional B2B de servicios de consultoría en automatización e Inteligencia Artificial para PyMEs en México, enfocado en conversión, claridad de valor, estándar **UI/UX 2026** y optimización total para **Hostinger**.

- **Audiencia:** Directores generales, gerentes de operaciones y dueños de PyMEs en México.
- **Tono:** Profesional, ejecutivo, directo, orientado a resultados y cercano.
- **Propuesta Única de Valor (UVP):** *"Transformamos la complejidad operativa de las PyMEs mexicanas en ventajas competitivas mediante automatización inteligente e Inteligencia Artificial aplicada. Menos fricción, más rentabilidad."*
- **Secciones requeridas (todas implementadas en `index.html`):**
  - **A. Hero:** *"Automatización e Inteligencia Artificial para PyMEs: Escala tu operación sin incrementar tu nómina."* + subtítulo + CTA `Agendar Diagnóstico Gratuito`.
  - **B. Paquetes de Soluciones:**
    - *Paquete 1:* Modernización BI y Aceleración con IA.
    - *Paquete 2:* Portales Operativos y Control de Inventario a Medida.
  - **C. Ahorro y Eficiencia:** Hasta 40% reducción de tiempos administrativos, ROI medible en los primeros 90 días, implementación ágil + **Simulador interactivo de ahorro operativo en MXN** con transferencia en 1 clic al formulario.
  - **D. Portafolio Vivo / Casos de Éxito:** Switcher modular para 4 industrias clave en México (Logística y Distribución, Manufactura Ligera, Comercio B2B y Servicios Profesionales) en formato *Reto inicial ➔ Solución implementada ➔ Resultado cuantificable*.
  - **E. Puerta de Entrada de Diagnóstico:** *"¿Sabes qué procesos de tu negocio están absorbiendo tu rentabilidad?"* + sesión express de 30 min sin costo + formulario breve (Nombre, Empresa, Correo Electrónico y Principal Desafío Operativo).
- **SEO Local México:** Palabras clave objetivo *"Consultoría IA PyMEs México"*, *"Automatización de procesos empresariales"* y *"Control de inventario a medida"*, con metadatos Open Graph, `JSON-LD` (`ProfessionalService` + `OfferCatalog`), `robots.txt` y `sitemap.xml`.

---

## 2. Estado Actual (Completado y Verificado)

- Sitio web estático completo en HTML5 / CSS3 / Vanilla JS (`index.html`, `styles.css`, `app.js`), sin dependencias de runtime para máximo puntaje PageSpeed en Hostinger.
- 3 fotografías editoriales originales generadas y optimizadas a `.webp` (65–111 KB) con respaldo `.jpg` en `assets/images/`:
  - `hero-consultoria-mx.webp`
  - `paquete-bi-analitica.webp`
  - `caso-logistica-inventario.webp`
- Configuración lista para servidor Hostinger LiteSpeed/Apache en `.htaccess`.
- **Auditorías ya aprobadas:**
  - `impeccable detect`: 0 errores críticos, 0 patrones genéricos de IA.
  - Verificación visual e interactiva en navegador real en **escritorio (`1440×900`)** y **móvil (`390×844`)**: 0 errores de consola, 0 desbordamiento horizontal, imágenes completas sin huecos, tabs y simulador ROI validados, y formulario con validación <100 ms y reinicio limpio.

---

## 3. Pendientes de Personalización Antes de Publicar en Hostinger

Estos son los elementos editables que quedaron preparados con valores de demostración para que el usuario los ajuste cuando lo indique:

1. **Marca comercial:** Actualmente usa `Vértice Operativo` (definir si cambiará a `RKS` u otro nombre comercial y reemplazar el logotipo SVG en `index.html`).
2. **Dominio y correo:** Reemplazar `https://verticeoperativo.mx` y `contacto@verticeoperativo.mx` en `index.html`, `app.js`, `robots.txt` y `sitemap.xml`.
3. **Conexión real del formulario:** Definir `FORM_ENDPOINT` en `app.js` (línea 11) con Formspree, webhook de Make/n8n o script PHP SMTP de Hostinger.
4. **Casos de éxito reales:** Sustituir los 4 escenarios ilustrativos de `#casos` cuando el usuario provea casos reales con métricas propias (actualmente llevan una nota transparente de escenarios representativos).

---

## 4. Cómo Vista-Previa Localmente en la Otra Computadora

Desde la raíz del repositorio:

```powershell
# Con Node.js (sin instalar dependencias)
npx --yes serve .
```

O abre `index.html` directamente en tu navegador.
