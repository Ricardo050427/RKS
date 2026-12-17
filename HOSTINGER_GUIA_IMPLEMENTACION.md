# Guía de Implementación y Optimización en Hostinger (2026)

Esta guía te permite publicar el sitio web completo en **Hostinger** bajo dos modalidades según tu plan y preferencia: **Opción A (Publicación directa en Hostinger Web Hosting / hPanel — recomendada para máxima velocidad y microinteracciones completas)** y **Opción B (Implementación modular en Hostinger Website Builder)**.

---

## 1. Personalización rápida antes de publicar (5 minutos)

Antes de subir el sitio, reemplaza únicamente los datos de ejemplo de la marca (`Vértice Operativo`):

1. **Nombre comercial y dominio:** busca y reemplaza `Vértice Operativo` y `https://verticeoperativo.mx` en `index.html`, `robots.txt` y `sitemap.xml`.
2. **Correo de contacto:** sustituye `contacto@verticeoperativo.mx` en `index.html` y `app.js`.
3. **Envío real del formulario de diagnóstico:**
   - Abre `app.js` línea 11 y sustituye `const FORM_ENDPOINT = null;` por tu endpoint real:
     - **Formspree / Basin / Tally Webhook:** `https://formspree.io/f/TU_ID`
     - **Make / n8n / Zapier Webhook:** envía directo a tu CRM (HubSpot, Pipedrive, Notion o Google Sheets) y dispara notificación por correo/WhatsApp.
     - **Hostinger Email (PHP):** si usas Hosting Web de Hostinger, puedes conectar un script `enviar-diagnostico.php` con SMTP de Hostinger.
4. **Casos de éxito:** sustituye los 4 escenarios ilustrativos en `#casos` (`index.html`) por clientes reales o mantén la nota de escenarios representativos mientras reúnes métricas firmadas.

---

## 2. Opción A (Recomendada): Despliegue directo en Hostinger Web Hosting (`public_html/`)

Ideal para lograr **95–100 en Google PageSpeed Insights**, control total de SEO local JSON-LD, caché LiteSpeed y microinteracciones fluidas a 60 fps sin sobrecarga de constructores visuales.

### Pasos en hPanel de Hostinger:
1. Entra a **hPanel ➔ Sitios web ➔ Administrar ➔ Archivos ➔ Administrador de archivos**.
2. Abre la carpeta `public_html/` (elimina el archivo `default.php` si existe).
3. Sube todo el contenido de la carpeta del proyecto:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `.htaccess` (activa HTTPS 301, HSTS, compresión Gzip y caché de 1 año para WebP/CSS/JS)
   - `robots.txt`
   - `sitemap.xml`
   - `assets/images/` (contiene los archivos `.webp` ultraligeros de 65–110 KB y respaldos `.jpg`)
4. En hPanel ➔ **Avanzado ➔ Certificado SSL**, verifica que **Forzar HTTPS** esté activo.
5. En hPanel ➔ **Rendimiento ➔ Caché**, activa **LiteSpeed Cache** y compresión **Brotli** si tu plan la muestra habilitada.

---

## 3. Opción B: Implementación en Hostinger Website Builder

Si prefieres gestionar el texto desde el editor visual de **Hostinger Website Builder**, replica exactamente la arquitectura de secciones y la paleta bloqueada:

### Configuración Global (Estilos del Sitio en Hostinger Builder)
- **Fondo principal (Ground):** `#FAFBF9`
- **Superficie alterna (Subtle):** `#F1F5F8`
- **Texto principal:** `#0F172A`
- **Texto secundario:** `#334155`
- **Color de acento único (Botones y enlaces):** `#0B4F6C` (Hover `#083A50`)
- **Tipografías Google Fonts nativas en Hostinger:**
  - Títulos: `Schibsted Grotesk` (Peso 600 / 700, espaciado `-0.03em`)
  - Párrafos: `Source Sans 3` (Peso 400 / 600, tamaño base `16px`, interlineado `1.6`)
- **Botones globales:** Radio de borde `6px`, relleno `12px 22px`, texto siempre en una sola línea: `Agendar Diagnóstico Gratuito`.

### Mapeo Sección por Sección en Hostinger Website Builder

| Sección en Hostinger | Layout nativo sugerido | Contenido y Optimización |
|---|---|---|
| **Header** | Barra fija (`68px`), logo izquierda, 4 enlaces centro, 1 botón derecha | Enlaces: `Soluciones`, `Impacto y ROI`, `Casos de éxito`, `Metodología` + Botón `Agendar Diagnóstico Gratuito`. |
| **A. Hero** | Grid 2 columnas (`55% / 45%`), padding superior `48px` | Izquierda: `H1` + Subtítulo + CTA principal. Derecha: Imagen `hero-consultoria-mx.webp` (subir WebP para LCP < 1.5s). |
| **Franja UVP** | Sección de 1 fila con fondo `#F1F5F8` | Declaración de UVP en 2 columnas asimétricas (`70% / 30%`). |
| **B. Paquetes** | 2 bloques horizontales alternados (`Paquete 1` sobre `#FFFFFF`, `Paquete 2` sobre `#F1F5F8`) | Usa bloques de texto + imagen `paquete-bi-analitica.webp` o inserta el bloque de código embebido para conservar los tabs interactivos. |
| **C. Impacto + Simulador** | 2 columnas (`48% / 52%`) | Izquierda: lista arquitectónica con divisores horizontales (`Hasta 40%`, `90 días`, `Ágil`). Derecha: usa el elemento **Código Embebido (Embed Code)** de Hostinger para incrustar el Estimador de Ahorro Operativo. |
| **D. Casos de Éxito** | Sección `#F1F5F8` + Contenedor modular | Inserta el bloque con pestañas por industria (Logística, Manufactura Ligera, Comercio B2B, Servicios Profesionales) y `caso-logistica-inventario.webp`. |
| **E. Diagnóstico** | 2 columnas (`46% / 54%`) | Izquierda: Título + descripción + 3 puntos de agenda. Derecha: Formulario nativo de Hostinger con exactamente 4 campos (`Nombre`, `Empresa`, `Correo Electrónico`, `Principal Desafío Operativo`) y etiqueta siempre arriba del campo. |

### Configuración SEO Local (México) en Hostinger Website Builder
En el panel lateral izquierdo ➔ **Configuración del sitio web ➔ SEO**:
- **Idioma del sitio:** Español (México) — `es-MX`
- **Título SEO:** `Consultoría IA PyMEs México | Automatización de Procesos y Control de Inventario a Medida`
- **Meta descripción:** `Consultoría de automatización de procesos empresariales e Inteligencia Artificial para PyMEs en México. Modernización BI, tableros ejecutivos y control de inventario a medida con ROI en 90 días.`
- **Código personalizado (`<head>`):** En **Integraciones ➔ Código personalizado**, pega el bloque `<script type="application/ld+json">` de `index.html` para habilitar datos estructurados `ProfessionalService` en Google México.

---

## 4. Checklist de Verificación Post-Publicación (SEO & Core Web Vitals)

1. Verifica tu dominio en **Google Search Console** y envía `https://tudominio.mx/sitemap.xml`.
2. Valida los datos estructurados JSON-LD en [Google Rich Results Test](https://search.google.com/test/rich-results).
3. Ejecuta **Google PageSpeed Insights** en móvil y escritorio para confirmar LCP < 2.0s y CLS = 0.00.
4. Prueba el formulario en móvil (`390px`) y verifica que el correo o webhook llegue correctamente.
