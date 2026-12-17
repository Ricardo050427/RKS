/**
 * RKS — Motor Cinético Antigravity + Interacciones UX 2026 (Vanilla ES6, cero dependencias)
 * Optimizado para despliegue ligero en Hostinger con rendimiento 60fps.
 */
(function () {
  'use strict';

  // =========================================================================
  // CONFIGURACIÓN DE ENVÍO PARA HOSTINGER (Opcional)
  // Reemplaza null por tu endpoint de Formspree, Make/n8n webhook o PHP en Hostinger
  // =========================================================================
  const FORM_ENDPOINT = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* -----------------------------------------------------------------------
     0. Campo Cinético de Partículas estilo Antigravity (60fps, GPU-friendly)
        Partículas en morado RKS + platino con deriva ascendente sin gravedad
        y repulsión elástica suave al movimiento del cursor.
     ----------------------------------------------------------------------- */
  function initAntigravityCanvas() {
    const canvas = document.getElementById('rks-antigravity-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hero = canvas.closest('.hero-antigravity');
    const palette = [
      { r: 124, g: 58, b: 237 },  // Morado RKS #7C3AED
      { r: 139, g: 92, b: 246 },  // Morado medio #8B5CF6
      { r: 167, g: 139, b: 250 }, // Lavanda luminoso #A78BFA
      { r: 244, g: 244, b: 247 }  // Platino hielo #F4F4F7
    ];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;
    let isVisible = true;
    let tick = 0;

    function createParticles() {
      const area = width * height;
      const count = Math.max(65, Math.min(185, Math.round(area / 7600)));
      const cx = width * 0.5;
      const cy = height * 0.5;
      particles = [];

      for (let i = 0; i < count; i += 1) {
        // Distribución orbital elegante alrededor del viewport (más densa en periferia)
        const angle = Math.random() * Math.PI * 2;
        const radiusBias = 0.24 + Math.pow(Math.random(), 0.72) * 0.82;
        const rx = width * 0.54 * radiusBias;
        const ry = height * 0.56 * radiusBias;
        const homeX = cx + Math.cos(angle) * rx;
        const homeY = cy + Math.sin(angle) * ry;
        const color = palette[i % 5 === 0 ? 3 : i % 3];
        const isDash = i % 3 === 0;

        particles.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          size: isDash ? 1.8 + Math.random() * 1.4 : 1.5 + Math.random() * 2.1,
          length: isDash ? 7 + Math.random() * 10 : 0,
          angle: Math.atan2(homeY - cy, homeX - cx) + Math.PI * 0.5,
          driftSpeed: 0.14 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.58,
          color
        });
      }
    }

    function resize() {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(460, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      drawFrame(true);
    }

    function drawFrame(staticOnly) {
      ctx.clearRect(0, 0, width, height);

      // Resplandor atmosférico muy contenido en morado RKS en la parte superior
      const bgGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.2,
        10,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.62
      );
      bgGlow.addColorStop(0, 'rgba(124, 58, 237, 0.16)');
      bgGlow.addColorStop(0.55, 'rgba(124, 58, 237, 0.04)');
      bgGlow.addColorStop(1, 'rgba(8, 8, 12, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      const repelRadius = 155;
      const repelRadiusSq = repelRadius * repelRadius;

      if (!staticOnly) tick += 0.008;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!staticOnly) {
          // Movimiento flotante ingrávido (ascenso suave + onda orbital)
          p.homeY -= p.driftSpeed * 0.32;
          if (p.homeY < -24) {
            p.homeY = height + 24;
            p.y = p.homeY;
          }

          const targetX = p.homeX + Math.cos(tick + p.phase) * 14;
          const targetY = p.homeY + Math.sin(tick * 1.15 + p.phase) * 10;

          // Repulsión orgánica al cursor
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repelRadius) * 1.65;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Retorno elástico suave (resorte amortiguado)
          p.vx += (targetX - p.x) * 0.028;
          p.vy += (targetY - p.y) * 0.028;
          p.vx *= 0.88;
          p.vy *= 0.88;
          p.x += p.vx;
          p.y += p.vy;
        }

        const { r, g, b } = p.color;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;

        if (p.length > 0) {
          const rot = p.angle + (staticOnly ? 0 : Math.sin(tick + p.phase) * 0.25);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(rot);
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.length * 0.5, 0);
          ctx.lineTo(p.length * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      if (!isVisible || prefersReducedMotion.matches) {
        rafId = null;
        return;
      }
      drawFrame(false);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (prefersReducedMotion.matches) {
        drawFrame(true);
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
          pointer.x = e.clientX - rect.left;
          pointer.y = e.clientY - rect.top;
          pointer.active = true;
        },
        { passive: true }
      );

      hero.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    if ('IntersectionObserver' in window && hero) {
      const heroVis = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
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
    startLoop();
  }

  initAntigravityCanvas();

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
     2. Revelación progresiva en scroll (Stagger contenido, visible sin JS)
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
     3. Menú móvil accesible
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
     4. Sistema de Tabs con indicador deslizante GPU (Paquetes + Casos)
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
