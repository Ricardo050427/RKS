/**
 * RKS — Motor Cinético 3D Antigravity + Interacciones UX 2026 (Vanilla ES6)
 * Campo magnético de alta visibilidad sobre lienzo Blanco Galería:
 * - Anillo escultórico 3D en órbita y respiración continua (Morado Real + Negro Obsidiana)
 * - Trazos vectoriales orientados dinámicamente por su vector de flujo y velocidad
 * - Campo de repulsión/vórtice magnético al cursor (260px) con retorno elástico (spring)
 * - Onda expansiva radial al hacer clic/tocar en el Hero
 */
(function () {
  'use strict';

  // =========================================================================
  // CONFIGURACIÓN DE ENVÍO PARA HOSTINGER (Opcional)
  // =========================================================================
  const FORM_ENDPOINT = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* -----------------------------------------------------------------------
     0. Campo Cinético Escultórico 3D estilo Antigravity (Alta Visibilidad)
     ----------------------------------------------------------------------- */
  function initAntigravityField() {
    const canvas = document.getElementById('rks-antigravity-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hero = canvas.closest('.hero-antigravity');

    // Paleta de alto contraste sobre Blanco Galería (#FFFFFF)
    const palette = [
      { r: 109, g: 40, b: 217 },  // Morado Real RKS (#6D28D9)
      { r: 124, g: 58, b: 237 },  // Morado Vibrante (#7C3AED)
      { r: 76, g: 29, b: 149 },   // Morado Profundo (#4C1D95)
      { r: 139, g: 92, b: 246 },  // Violeta Medio (#8B5CF6)
      { r: 10, g: 10, b: 15 }     // Negro Obsidiana (#0A0A0F)
    ];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let ripples = [];
    let pointer = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, vx: 0, vy: 0, active: false };
    let rafId = null;
    let isVisible = true;
    let time = 0;

    function buildRingParticles() {
      const minDim = Math.min(width, height);
      const isMobile = width < 768;
      // Alta densidad escultórica que se percibe al instante
      const count = isMobile ? 160 : 340;
      particles = [];

      for (let i = 0; i < count; i += 1) {
        // Distribución en 3 capas concéntricas de anillo + nube flotante periférica
        const goldenAngle = i * 2.399963229728653;
        const layer = i % 10;
        let radiusNorm;
        if (layer < 6) {
          // Anillo principal visible rodeando el titular
          radiusNorm = 0.34 + (i / count) * 0.24 + (Math.random() - 0.5) * 0.08;
        } else if (layer < 9) {
          // Banda exterior expansiva
          radiusNorm = 0.55 + Math.random() * 0.36;
        } else {
          // Partículas interiores más suaves
          radiusNorm = 0.22 + Math.random() * 0.14;
        }

        const rxScale = isMobile ? 0.85 : width / Math.max(height, 1) * 0.62;
        const ryScale = isMobile ? 0.58 : 0.72;
        const depth = 0.45 + Math.random() * 0.95; // Profundidad 3D simulada

        // Selección cromática: 72% tonos morado RKS, 28% negro obsidiana
        const colorIndex = i % 7 === 0 || i % 11 === 0 ? 4 : i % 4;
        const color = palette[colorIndex];
        const isDot = i % 5 === 0;

        particles.push({
          baseAngle: goldenAngle,
          radiusX: minDim * radiusNorm * rxScale,
          radiusY: minDim * radiusNorm * ryScale,
          depth,
          orbitSpeed: (0.00055 + Math.random() * 0.00085) * (i % 2 === 0 ? 1 : -0.65),
          waveAmp: 10 + Math.random() * 22,
          waveFreq: 1.4 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          x: width * 0.5,
          y: height * 0.5,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          thickness: (isDot ? 2.4 : 2.1 + Math.random() * 1.6) * (0.7 + depth * 0.45),
          length: isDot ? 0 : (10 + Math.random() * 16) * (0.7 + depth * 0.45),
          alpha: (0.42 + Math.random() * 0.5) * Math.min(1, 0.55 + depth * 0.5),
          color
        });
      }

      // Colocar inmediatamente en sus posiciones orbitales iniciales (sin explosión desde el centro)
      const cx = width * 0.5;
      const cy = height * 0.5;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x = cx + Math.cos(p.baseAngle) * p.radiusX;
        p.y = cy + Math.sin(p.baseAngle) * p.radiusY;
      }
    }

    function resize() {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(520, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildRingParticles();
      draw(true);
    }

    function draw(staticOnly) {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const repelRadius = width < 768 ? 160 : 250;
      const repelRadiusSq = repelRadius * repelRadius;

      if (!staticOnly) {
        time += 0.016;
        // Decaimiento suave de velocidad del puntero
        pointer.vx *= 0.86;
        pointer.vy *= 0.86;
      }

      // Actualizar ondas de clic (antigravity pulse)
      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        const rip = ripples[r];
        rip.radius += 11;
        rip.strength *= 0.94;
        if (rip.strength < 0.04 || rip.radius > Math.max(width, height)) {
          ripples.splice(r, 1);
        }
      }

      // Respiración global sutil del anillo 3D (como antigravity.google)
      const breath = staticOnly ? 1 : 1 + Math.sin(time * 0.7) * 0.045;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        const angle = p.baseAngle + (staticOnly ? 0 : time * p.orbitSpeed * 60);
        const radialWave = staticOnly
          ? 0
          : Math.sin(time * p.waveFreq + p.phase + angle * 2) * p.waveAmp;

        const targetX = cx + Math.cos(angle) * (p.radiusX * breath + radialWave);
        const targetY = cy + Math.sin(angle) * (p.radiusY * breath + radialWave * 0.85);

        if (!staticOnly) {
          // Fuerza de repulsión magnética + vórtice tangencial con el cursor
          const curX = targetX + p.dx;
          const curY = targetY + p.dy;

          if (pointer.active) {
            const diffX = curX - pointer.x;
            const diffY = curY - pointer.y;
            const distSq = diffX * diffX + diffY * diffY;
            if (distSq < repelRadiusSq && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.pow(1 - dist / repelRadius, 1.5);
              const nx = diffX / dist;
              const ny = diffY / dist;
              // Repulsión fuerte + ligero remolino + estela de velocidad del puntero
              p.vx += nx * falloff * 5.2 - ny * falloff * 1.4 + pointer.vx * falloff * 0.14;
              p.vy += ny * falloff * 5.2 + nx * falloff * 1.4 + pointer.vy * falloff * 0.14;
            }
          }

          // Ondas expansivas al hacer clic
          for (let r = 0; r < ripples.length; r += 1) {
            const rip = ripples[r];
            const rx = curX - rip.x;
            const ry = curY - rip.y;
            const d = Math.sqrt(rx * rx + ry * ry) || 1;
            const band = Math.abs(d - rip.radius);
            if (band < 75) {
              const impulse = (1 - band / 75) * rip.strength * 7.5;
              p.vx += (rx / d) * impulse;
              p.vy += (ry / d) * impulse;
            }
          }

          // Física de resorte amortiguado (spring return)
          p.vx += -p.dx * 0.055;
          p.vy += -p.dy * 0.055;
          p.vx *= 0.85;
          p.vy *= 0.85;
          p.dx += p.vx;
          p.dy += p.vy;
        }

        p.x = targetX + p.dx;
        p.y = targetY + p.dy;

        // Orientación dinámica del trazo: sigue la tangente orbital + inclinación por velocidad
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const tangentAngle = Math.atan2(p.y - cy, p.x - cx) + Math.PI * 0.5;
        const motionAngle = speed > 0.6 ? Math.atan2(p.vy, p.vx) : tangentAngle;
        const blend = Math.min(1, speed / 5.5);
        const renderAngle = tangentAngle + (motionAngle - tangentAngle) * blend * 0.65;

        // Aumento sutil de energía visual cuando el cursor agita las partículas
        const energyBoost = Math.min(0.32, speed * 0.045);
        const finalAlpha = Math.min(0.96, p.alpha + energyBoost);
        const { r, g, b } = p.color;

        if (p.length > 0) {
          const dynamicLen = p.length + Math.min(14, speed * 1.35);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(renderAngle);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${finalAlpha.toFixed(3)})`;
          ctx.lineWidth = p.thickness;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-dynamicLen * 0.5, 0);
          ctx.lineTo(dynamicLen * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${finalAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.thickness * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      if (!isVisible || prefersReducedMotion.matches) {
        rafId = null;
        return;
      }
      draw(false);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion.matches) {
        draw(true);
        return;
      }
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    if (hero) {
      hero.addEventListener(
        'pointermove',
        (e) => {
          const rect = hero.getBoundingClientRect();
          const nx = e.clientX - rect.left;
          const ny = e.clientY - rect.top;
          if (pointer.active) {
            pointer.vx = Math.max(-28, Math.min(28, nx - pointer.x));
            pointer.vy = Math.max(-28, Math.min(28, ny - pointer.y));
          }
          pointer.x = nx;
          pointer.y = ny;
          pointer.active = true;
        },
        { passive: true }
      );

      hero.addEventListener('pointerleave', () => {
        pointer.active = false;
      });

      hero.addEventListener('pointerdown', (e) => {
        if (e.target.closest('a, button')) return;
        const rect = hero.getBoundingClientRect();
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 12,
          strength: 1
        });
      });
    }

    if ('IntersectionObserver' in window && hero) {
      const heroVis = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) start();
        },
        { threshold: 0.01 }
      );
      heroVis.observe(hero);
    }

    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 120);
      },
      { passive: true }
    );

    resize();
    start();
  }

  initAntigravityField();

  /* -----------------------------------------------------------------------
     1. Barra de progreso de lectura (GPU transform: scaleX) + Nav activa
     ----------------------------------------------------------------------- */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let rafPending = false;
  function updateScrollProgress() {
    rafPending = false;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    },
    { passive: true }
  );
  updateScrollProgress();

  if ('IntersectionObserver' in window && trackedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === id) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* -----------------------------------------------------------------------
     2. Revelación progresiva en scroll (Stagger contenido)
     ----------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.setProperty('--reveal-delay', `${Math.min(batchIndex * 55, 165)}ms`);
          el.classList.add('is-visible');
          obs.unobserve(el);
          batchIndex += 1;
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -----------------------------------------------------------------------
     3. Menú móvil accesible con morphing X
     ----------------------------------------------------------------------- */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer || e.target.closest('a')) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     4. Sistema de Tabs Pill con indicador deslizante GPU (Paquetes + Casos)
     ----------------------------------------------------------------------- */
  function initSlidingTabs(tablistEl, indicatorEl) {
    if (!tablistEl || !indicatorEl) return;
    const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function positionIndicator(activeTab) {
      if (!activeTab) return;
      indicatorEl.style.width = `${activeTab.offsetWidth}px`;
      indicatorEl.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    }

    function activateTab(tab, focusTab) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        const panelId = t.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
          if (selected) {
            panel.classList.remove('is-entering');
            void panel.offsetWidth;
            panel.classList.add('is-entering');
          }
        }
      });
      positionIndicator(tab);
      if (focusTab) tab.focus();
    }

    tabs.forEach((tab, idx) => {
      tab.setAttribute('tabindex', tab.getAttribute('aria-selected') === 'true' ? '0' : '-1');
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateTab(tabs[(idx + 1) % tabs.length], true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateTab(tabs[0], true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activateTab(tabs[tabs.length - 1], true);
        }
      });
    });

    const initialTab = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    const reposition = () => {
      const current = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || initialTab;
      positionIndicator(current);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(reposition);
    }
    window.addEventListener('resize', reposition, { passive: true });
    reposition();
  }

  document.querySelectorAll('.scope-tabs').forEach((wrap) => {
    initSlidingTabs(
      wrap.querySelector('.scope-tablist'),
      wrap.querySelector('.scope-tab-indicator')
    );
  });

  initSlidingTabs(
    document.getElementById('industry-tablist'),
    document.getElementById('industry-indicator')
  );

  /* -----------------------------------------------------------------------
     5. Estimador Interactivo de Ahorro Operativo RKS
     ----------------------------------------------------------------------- */
  const sliderHours = document.getElementById('slider-hours');
  const sliderRate = document.getElementById('slider-rate');
  const sliderEff = document.getElementById('slider-efficiency');
  const outHours = document.getElementById('out-hours');
  const outRate = document.getElementById('out-rate');
  const outEff = document.getElementById('out-efficiency');
  const resHours = document.getElementById('res-hours');
  const resSavings = document.getElementById('res-savings');
  const transferCalcBtn = document.getElementById('transfer-calc-btn');

  const mxnFormatter = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0
  });

  function paintRangeTrack(input) {
    if (!input) return;
    const min = Number(input.min);
    const max = Number(input.max);
    const val = Number(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty('--range-pct', `${pct.toFixed(1)}%`);
  }

  let latestEstimate = { hoursSaved: 68, monthlyMxn: 14960, effPct: 35, weeklyHours: 45 };

  function updateCalculator() {
    if (!sliderHours || !sliderRate || !sliderEff) return;
    const weeklyHours = Number(sliderHours.value);
    const hourlyRate = Number(sliderRate.value);
    const effPct = Number(sliderEff.value);

    paintRangeTrack(sliderHours);
    paintRangeTrack(sliderRate);
    paintRangeTrack(sliderEff);

    const monthlySavedHours = Math.round(weeklyHours * 4.33 * (effPct / 100));
    const monthlySavingsMxn = monthlySavedHours * hourlyRate;

    latestEstimate = {
      hoursSaved: monthlySavedHours,
      monthlyMxn: monthlySavingsMxn,
      effPct,
      weeklyHours
    };

    outHours.textContent = `${weeklyHours} hrs/sem`;
    outRate.textContent = `${mxnFormatter.format(hourlyRate)} MXN`;
    outEff.textContent = `${effPct}%`;
    resHours.textContent = `${monthlySavedHours} hrs`;
    resSavings.textContent = `${mxnFormatter.format(monthlySavingsMxn)} MXN`;
  }

  [sliderHours, sliderRate, sliderEff].forEach((input) => {
    if (input) input.addEventListener('input', updateCalculator);
  });
  updateCalculator();

  /* -----------------------------------------------------------------------
     6. Precarga contextual al formulario desde Paquetes, Casos o Simulador
     ----------------------------------------------------------------------- */
  const prefillBanner = document.getElementById('prefill-banner');
  const prefillBannerText = document.getElementById('prefill-banner-text');
  const prefillClear = document.getElementById('prefill-clear');
  const inputDesafio = document.getElementById('input-desafio');
  const inputNombre = document.getElementById('input-nombre');

  function applyPrefill(label, text) {
    if (!inputDesafio) return;
    inputDesafio.value = text;
    validateField('desafio');
    if (prefillBanner && prefillBannerText) {
      prefillBannerText.textContent = label;
      prefillBanner.hidden = false;
    }
    const formSection = document.getElementById('diagnostico');
    if (formSection) {
      formSection.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    }
    window.setTimeout(() => {
      if (inputNombre) inputNombre.focus({ preventScroll: true });
    }, 350);
  }

  if (transferCalcBtn) {
    transferCalcBtn.addEventListener('click', () => {
      const summary = `Estimación inicial: ~${latestEstimate.weeklyHours} hrs/sem en tareas manuales (objetivo ${latestEstimate.effPct}% automatización ≈ ${latestEstimate.hoursSaved} hrs/mes y ${mxnFormatter.format(latestEstimate.monthlyMxn)} MXN/mes recuperables). Buscamos evaluar cómo priorizar esta automatización con RKS.`;
      applyPrefill('Estimación de ahorro cargada en tu desafío operativo.', summary);
    });
  }

  document.querySelectorAll('[data-select-package]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const pkg = trigger.getAttribute('data-select-package');
      if (!pkg) return;
      e.preventDefault();
      applyPrefill(
        `Interés preseleccionado: ${pkg}.`,
        `Nos interesa evaluar el alcance de "${pkg}" con RKS para nuestra operación actual.`
      );
    });
  });

  if (prefillClear) {
    prefillClear.addEventListener('click', () => {
      if (inputDesafio) {
        inputDesafio.value = '';
        const group = inputDesafio.closest('.field-group');
        if (group) group.classList.remove('is-valid', 'is-error');
      }
      if (prefillBanner) prefillBanner.hidden = true;
    });
  }

  /* -----------------------------------------------------------------------
     7. Formulario de Diagnóstico RKS (Validación en vivo <100ms)
     ----------------------------------------------------------------------- */
  const form = document.getElementById('diagnostic-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnText = document.getElementById('submit-btn-text');
  const confirmationEl = document.getElementById('form-confirmation');
  const confirmName = document.getElementById('confirm-name');
  const confirmCompany = document.getElementById('confirm-company');
  const confirmEmail = document.getElementById('confirm-email');
  const confirmSummary = document.getElementById('confirm-summary');
  const copySummaryBtn = document.getElementById('copy-summary-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const validators = {
    nombre: (v) => (v.trim().length >= 2 ? '' : 'Ingresa tu nombre completo (mínimo 2 caracteres).'),
    empresa: (v) => (v.trim().length >= 2 ? '' : 'Indica el nombre de tu empresa.'),
    correo: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
        ? ''
        : 'Ingresa un correo electrónico válido (ej. nombre@empresa.com.mx).',
    desafio: (v) =>
      v.trim().length >= 12
        ? ''
        : 'Describe brevemente tu principal cuello de botella (mínimo 12 caracteres).'
  };

  function validateField(name) {
    if (!form) return true;
    const group = form.querySelector(`.field-group[data-field="${name}"]`);
    const input = form.querySelector(`[name="${name}"]`);
    const errEl = document.getElementById(`err-${name}`);
    if (!group || !input || !errEl) return true;

    const msg = validators[name](input.value);
    errEl.textContent = msg;
    input.setAttribute('aria-invalid', String(Boolean(msg)));
    group.classList.toggle('is-error', Boolean(msg));
    group.classList.toggle('is-valid', !msg && input.value.trim().length > 0);
    return !msg;
  }

  if (form) {
    let hasAttemptedSubmit = false;

    Object.keys(validators).forEach((name) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input) return;
      let touched = false;
      input.addEventListener('blur', () => {
        if (input.value.trim().length > 0 || hasAttemptedSubmit) {
          touched = true;
          validateField(name);
        }
      });
      input.addEventListener('input', () => {
        if (touched || hasAttemptedSubmit || input.value.trim().length >= 4) {
          touched = true;
          validateField(name);
        }
      });
    });

    let lastSubmittedPlainText = '';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      hasAttemptedSubmit = true;
      const fieldNames = Object.keys(validators);
      let firstInvalid = null;

      fieldNames.forEach((name) => {
        const ok = validateField(name);
        if (!ok && !firstInvalid) {
          firstInvalid = form.querySelector(`[name="${name}"]`);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const payload = {
        nombre: form.elements.nombre.value.trim(),
        empresa: form.elements.empresa.value.trim(),
        correo: form.elements.correo.value.trim(),
        desafio: form.elements.desafio.value.trim(),
        origen: window.location.href,
        fecha: new Date().toISOString()
      };

      submitBtn.disabled = true;
      submitBtnText.textContent = 'Enviando solicitud...';

      try {
        if (FORM_ENDPOINT) {
          const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!response.ok) throw new Error('Error de envío');
        } else {
          await new Promise((resolve) => window.setTimeout(resolve, 320));
        }

        confirmName.textContent = payload.nombre;
        confirmCompany.textContent = payload.empresa;
        confirmEmail.textContent = payload.correo;
        confirmSummary.innerHTML = '';

        const pChallenge = document.createElement('p');
        pChallenge.innerHTML = '<strong>Desafío operativo registrado:</strong> ';
        pChallenge.appendChild(document.createTextNode(payload.desafio));
        confirmSummary.appendChild(pChallenge);

        lastSubmittedPlainText = `Solicitud de Diagnóstico Express RKS (30 min)\nNombre: ${payload.nombre}\nEmpresa: ${payload.empresa}\nCorreo: ${payload.correo}\nDesafío: ${payload.desafio}`;

        form.hidden = true;
        confirmationEl.hidden = false;
        confirmationEl.focus();
      } catch (_err) {
        const errDesafio = document.getElementById('err-desafio');
        if (errDesafio) {
          errDesafio.textContent =
            'No pudimos enviar el formulario en este momento. Intenta de nuevo o escríbenos directamente a contacto@rks.mx.';
        }
      } finally {
        submitBtn.disabled = false;
        submitBtnText.textContent = 'Agendar Diagnóstico Gratuito';
      }
    });

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', async () => {
        if (!lastSubmittedPlainText || !navigator.clipboard) return;
        try {
          await navigator.clipboard.writeText(lastSubmittedPlainText);
          copySummaryBtn.textContent = 'Resumen copiado';
          window.setTimeout(() => {
            copySummaryBtn.textContent = 'Copiar resumen';
          }, 2200);
        } catch (_err) {
          copySummaryBtn.textContent = 'No disponible';
        }
      });
    }

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        hasAttemptedSubmit = false;
        form.reset();
        form.querySelectorAll('.field-group').forEach((g) => {
          g.classList.remove('is-valid', 'is-error');
        });
        form.querySelectorAll('.field-error').forEach((el) => {
          el.textContent = '';
        });
        form.querySelectorAll('[aria-invalid]').forEach((el) => {
          el.removeAttribute('aria-invalid');
        });
        if (prefillBanner) prefillBanner.hidden = true;
        confirmationEl.hidden = true;
        form.hidden = false;
        if (inputNombre) inputNombre.focus();
      });
    }
  }
})();
