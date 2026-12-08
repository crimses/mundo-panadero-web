/**
 * El Mundo del Panadero. Interacciones del sitio.
 * Sin build: vanilla JS + GSAP/ScrollTrigger por CDN (opcional, con fallback).
 * Respeta prefers-reduced-motion en todos los módulos de animación.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobileViewport = window.matchMedia('(max-width: 640px)').matches;
  const isIntroHiddenViewport = window.matchMedia('(max-width: 1024px)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (hasGsap) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* ---------- año dinámico en footer ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- logo: fallback tipográfico si falta el archivo real ---------- */
  document.querySelectorAll('.logo__img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const fallback = img.nextElementSibling;
      if (fallback) fallback.style.display = 'inline';
    }, { once: true });
  });

  /* ---------- menú mobile ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- header compacto al scrollear ---------- */
  const header = document.querySelector('.site-header');
  let compactThreshold = 40;
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-compact', window.scrollY > compactThreshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- revelado genérico por IntersectionObserver ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window) {
    revealEls.forEach((el, i) => {
      const group = el.closest('[data-reveal-group]');
      const indexInGroup = group ? Array.from(group.querySelectorAll('[data-reveal]')).indexOf(el) : i;
      el.style.transitionDelay = prefersReducedMotion ? '0ms' : `${Math.min(indexInGroup * 90, 450)}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- intro: banner de fotogramas con scroll-scrub (canvas) ---------- */
  const intro = document.querySelector('[data-intro]');
  if (intro && isIntroHiddenViewport) {
    intro.remove();
  } else if (intro) {
    const canvas = intro.querySelector('[data-intro-canvas]');
    const introHint = intro.querySelector('[data-intro-hint]');
    const introContent = intro.querySelector('.intro__content');
    const totalFrames = parseInt(intro.dataset.introFrames, 10) || 0;
    const frameBase = intro.dataset.introFrameBase || '';

    if (canvas && totalFrames > 0) {
      const ctx = canvas.getContext('2d');
      const frames = new Array(totalFrames);
      let currentIndex = -1;

      const frameSrc = (i) => `${frameBase}${String(i + 1).padStart(4, '0')}.webp`;

      const drawFrame = (img) => {
        const cw = canvas.width;
        const ch = canvas.height;
        if (!cw || !ch) return;
        const canvasRatio = cw / ch;
        const imgRatio = img.width / img.height;
        let sx, sy, sw, sh;
        if (imgRatio > canvasRatio) {
          sh = img.height;
          sw = sh * canvasRatio;
          sx = (img.width - sw) / 2;
          sy = 0;
        } else {
          sw = img.width;
          sh = sw / canvasRatio;
          sx = 0;
          sy = (img.height - sh) / 2;
        }
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
      };

      const resizeCanvas = (width, height) => {
        // Durante el armado inicial del pin (GSAP) o mientras el layout todavía
        // se está acomodando, el ResizeObserver puede reportar una medida
        // transitoria de 0. Si la tomamos en cuenta, el canvas se resetea a un
        // buffer de 1x1 y queda mostrando un solo color sólido (el fondo) hasta
        // que algo más dispare otro resize. La ignoramos directamente.
        if (!width || !height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        if (currentIndex >= 0 && frames[currentIndex]) drawFrame(frames[currentIndex]);
      };

      const setFrame = (index) => {
        const clamped = Math.max(0, Math.min(totalFrames - 1, index));
        let img = frames[clamped];
        let drawIndex = clamped;
        // Si el frame pedido todavía no cargó (conexión lenta, scroll rápido),
        // mostramos el más cercano ya disponible en vez de dejar el canvas
        // congelado en un frame viejo o en blanco. Al llegar el frame real,
        // currentIndex ya no coincide con el objetivo, así que se actualiza solo.
        if (!img) {
          for (let d = 1; d < totalFrames && !img; d++) {
            if (frames[clamped - d]) { img = frames[clamped - d]; drawIndex = clamped - d; }
            else if (frames[clamped + d]) { img = frames[clamped + d]; drawIndex = clamped + d; }
          }
        }
        if (!img) return;
        // Redibuja siempre, aunque drawIndex no cambie: el canvas puede haber
        // quedado en blanco (resize, cambio de pestaña, memoria) sin que el
        // índice calculado varíe, y en ese caso saltear el draw lo dejaba vacío.
        currentIndex = drawIndex;
        drawFrame(img);
      };

      const loadFrame = (i) => new Promise((resolve) => {
        const img = new Image();
        img.onload = () => { frames[i] = img; resolve(); };
        img.onerror = resolve;
        img.src = frameSrc(i);
      });

      if ('ResizeObserver' in window) {
        new ResizeObserver((entries) => {
          const box = entries[0].contentRect;
          resizeCanvas(box.width, box.height);
        }).observe(canvas.parentElement);
      } else {
        const rect = canvas.getBoundingClientRect();
        resizeCanvas(rect.width, rect.height);
        window.addEventListener('resize', () => {
          const r = canvas.getBoundingClientRect();
          resizeCanvas(r.width, r.height);
        }, { passive: true });
      }

      // Al volver a la pestaña (o restaurar la página desde el historial), el
      // navegador puede haber descartado el contenido del canvas por memoria.
      // Lo forzamos a redibujar el frame que correspondía.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && currentIndex >= 0 && frames[currentIndex]) {
          drawFrame(frames[currentIndex]);
        }
      });

      const framePromises = [];
      for (let i = 0; i < totalFrames; i++) framePromises.push(loadFrame(i));

      framePromises[0].then(() => setFrame(0));

      if (hasGsap && !prefersReducedMotion) {
        const introTrigger = window.ScrollTrigger.create({
          trigger: intro,
          start: 'top top',
          end: '+=120%',
          pin: '.intro__pin',
          scrub: true,
          anticipatePin: 1,
          onUpdate(self) {
            const p = self.progress;
            setFrame(Math.round(p * (totalFrames - 1)));
            if (introHint) introHint.style.opacity = String(Math.max(0, 1 - p * 5));
            if (introContent) introContent.style.opacity = String(Math.max(0, 1 - p * 3));
            canvas.style.transform = `scale(${1 + p * 0.06})`;
          },
        });
        // El header compacto achica su propia altura (logo + padding). Si eso
        // pasa mientras el pin del intro está activo, desincroniza el cálculo
        // de inicio/fin de GSAP y se ve como un salto/acomodo en el primer scroll.
        // Por eso el header se mantiene en tamaño completo hasta que termina el pin.
        compactThreshold = introTrigger.end + 10;

        // Si la página recarga ya scrolleada dentro del rango del banner (el
        // navegador restaura la posición de scroll al recargar), el primer
        // onUpdate se dispara antes de que el frame que corresponde esté
        // cargado y no vuelve a dispararse solo. Al terminar de cargar todos
        // los frames, forzamos un último redibujado con el progreso actual.
        Promise.all(framePromises).then(() => {
          setFrame(Math.round(introTrigger.progress * (totalFrames - 1)));
        });
      } else {
        intro.classList.add('intro--static');
      }
    }
  }

  /* ---------- hero: reveal tipográfico + parallax (GSAP) ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const lines = hero.querySelectorAll('.hero__title .line span');

    if (hasGsap && !prefersReducedMotion) {
      window.gsap.set(lines, { yPercent: 110 });
      window.gsap.timeline({ delay: 0.3 })
        .to(lines, {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.12,
        })
        .from('.hero__subtitle, .hero__actions', {
          opacity: 0,
          y: 16,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.1,
        }, '-=0.4');

      const heroMedia = hero.querySelector('.hero__media');
      if (heroMedia) {
        window.gsap.to(heroMedia, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    } else {
      lines.forEach((span) => { span.style.transform = 'none'; });
    }
  }

  /* ---------- timeline: roadmap conectado al scroll (GSAP) ---------- */
  document.querySelectorAll('.timeline').forEach((timeline) => {
    const items = timeline.querySelectorAll('.timeline__item');
    if (!items.length) return;

    const progress = document.createElement('div');
    progress.className = 'timeline__progress';
    timeline.prepend(progress);

    if (hasGsap && !prefersReducedMotion) {
      window.gsap.to(progress, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
        },
      });

      items.forEach((item) => {
        window.ScrollTrigger.create({
          trigger: item,
          start: 'top center',
          onEnter: () => item.classList.add('is-active'),
          onLeaveBack: () => item.classList.remove('is-active'),
        });
      });
    } else {
      progress.style.transform = 'scaleY(1)';
      items.forEach((item) => item.classList.add('is-active'));
    }
  });

  /* ---------- video hero: pausar si reduced motion ---------- */
  const heroVideo = document.querySelector('.hero__media video');
  if (heroVideo && prefersReducedMotion) {
    heroVideo.pause();
    heroVideo.removeAttribute('autoplay');
  }

  /* ---------- catálogo (productos.html) ---------- */
  const catalogGrid = document.querySelector('[data-catalog-grid]');
  if (catalogGrid && window.PRODUCTS && window.CATEGORIES) {
    const searchInput = document.querySelector('[data-catalog-search]');
    const filterPills = document.querySelectorAll('[data-catalog-filter]');
    const countEl = document.querySelector('[data-catalog-count]');
    const emptyState = document.querySelector('[data-catalog-empty]');
    const hashSlug = window.location.hash.replace('#', '');
    const hashMatches = hashSlug && window.CATEGORIES.some((c) => c.slug === hashSlug);
    let activeCategory = hashMatches ? hashSlug : 'todas';

    function cardTemplate(product) {
      const category = window.CATEGORIES.find((c) => c.slug === product.category);
      return `
        <article class="product-card" data-reveal>
          <div class="media-placeholder media-placeholder--square product-card__media">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.closest('.product-card__media').innerHTML='&lt;span class=&quot;media-placeholder__tag&quot;&gt;${product.image}&lt;/span&gt;'">
          </div>
          <div class="product-card__body">
            <p class="product-card__category">${category ? category.name : ''}</p>
            <h3 class="product-card__name">${product.name}</h3>
            <p class="product-card__meta">Cód. ${product.code} · ${product.pack}</p>
          </div>
        </article>`;
    }

    function render() {
      const term = (searchInput && searchInput.value.trim().toLowerCase()) || '';
      const filtered = window.PRODUCTS.filter((p) => {
        const matchesCategory = activeCategory === 'todas' || p.category === activeCategory;
        const matchesTerm = !term || p.name.toLowerCase().includes(term) || p.code.includes(term);
        return matchesCategory && matchesTerm;
      });

      catalogGrid.innerHTML = filtered.map(cardTemplate).join('');
      if (countEl) {
        countEl.textContent = `${filtered.length} producto${filtered.length === 1 ? '' : 's'}`;
      }
      if (emptyState) {
        emptyState.hidden = filtered.length !== 0;
      }

      catalogGrid.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    }

    filterPills.forEach((pill) => {
      if (pill.dataset.catalogFilter === activeCategory) {
        filterPills.forEach((p) => p.setAttribute('aria-pressed', 'false'));
        pill.setAttribute('aria-pressed', 'true');
      }
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => p.setAttribute('aria-pressed', 'false'));
        pill.setAttribute('aria-pressed', 'true');
        activeCategory = pill.dataset.catalogFilter;
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', render);
    }

    render();
  }

  /* ---------- lightbox de recetas ---------- */
  const lightbox = document.querySelector('[data-lightbox]');
  if (lightbox && window.RECETAS) {
    const titleEl = lightbox.querySelector('[data-lightbox-title]');
    const bajadaEl = lightbox.querySelector('[data-lightbox-bajada]');
    const rendEl = lightbox.querySelector('[data-lightbox-rendimiento]');
    const ingredientesEl = lightbox.querySelector('[data-lightbox-ingredientes]');
    const pasosEl = lightbox.querySelector('[data-lightbox-pasos]');
    const closeBtn = lightbox.querySelector('[data-lightbox-close]');

    document.querySelectorAll('[data-recipe-open]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const receta = window.RECETAS.find((r) => r.slug === trigger.dataset.recipeOpen);
        if (!receta) return;

        titleEl.textContent = receta.titulo;
        bajadaEl.textContent = receta.bajada;
        rendEl.textContent = receta.rendimiento;
        ingredientesEl.innerHTML = receta.ingredientes.map((i) => `<li>${i}</li>`).join('');
        pasosEl.innerHTML = receta.pasos.map((p) => `<li>${p}</li>`).join('');

        lightbox.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => lightbox.close());
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

})();
