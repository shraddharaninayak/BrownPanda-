/* Brown Panda Pure Frontend Visual Shell — navigation, drawers, popups, forms, and backend actions intentionally disabled */
(() => {
  document.querySelectorAll('form').forEach(form =>
    form.addEventListener('submit', ev => ev.preventDefault())
  );
})();

/* BROWN_PANDA_HERO_3D_SWITCHER */
(() => {
  const hero = document.querySelector('.hero');
  const scrolly = document.querySelector('[data-hero-scrolly]') || hero;
  const stage = document.querySelector('[data-hero-stage]');
  const cardsNav = document.querySelector('.hero-collections');
  const cards = [...document.querySelectorAll('[data-collection-card]')];
  if (!hero || !stage || !cards.length) return;

  const mascot = hero.querySelector('[data-hero-mascot]');
  const discover = hero.querySelector('.hero-discover');
  const invitation = hero.querySelector('.hero-invitation');
  const models = new Map(
    [...stage.querySelectorAll('[data-hero-model]')].map(el => [el.dataset.heroModel, el])
  );
  const words = new Map(
    [...hero.querySelectorAll('[data-hero-word]')].map(el => [el.dataset.heroWord, el])
  );

  // Preload & warm-decode all model images cleanly before transitions
  const decodePromises = [...models.values(), mascot ? mascot.querySelector('img') : null]
    .filter(Boolean)
    .map(img => (typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve()));

  function setCardHighlight(key) {
    cards.forEach(c => {
      const selected = !!key && c.dataset.collectionCard === key;
      c.classList.toggle('is-active', selected);
      c.setAttribute('aria-pressed', String(selected));
    });
  }

  function applyStaticHero(modelKey, wordKey, cardKey) {
    models.forEach((img, k) => {
      const active = k === modelKey;
      img.classList.toggle('is-active', active);
      img.style.opacity = active ? '1' : '0';
      img.style.visibility = active ? 'visible' : 'hidden';
      img.style.transform = '';
      img.style.zIndex = active ? '2' : '1';
    });
    words.forEach((w, k) => {
      const active = k === wordKey;
      w.classList.toggle('is-active', active);
      w.style.opacity = active ? '1' : '0';
      w.style.visibility = active ? 'visible' : 'hidden';
      w.style.transform = '';
    });
    setCardHighlight(cardKey);
    if (mascot) {
      mascot.style.opacity = '0.9';
      mascot.style.visibility = 'visible';
      mascot.style.transform = '';
    }
  }

  const gsapLib = window.gsap;
  const ST = window.ScrollTrigger;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const params = new URLSearchParams(window.location.search);
  const queryCol = params.get('collection');

  if (!gsapLib || !ST || reducedMotion.matches) {
    if (queryCol === 'kids') applyStaticHero('kids', 'kids', 'kids');
    else if (queryCol === 'kurta') applyStaticHero('kurta', 'kurta', 'kurta');
    else if (queryCol === 'mens') applyStaticHero('mens', 'gentleman', 'mens');
    else applyStaticHero('default', 'gentleman', null);
    return;
  }

  gsapLib.registerPlugin(ST);
  ST.config({ ignoreMobileResize: true });
  const mm = gsapLib.matchMedia();

  // Desktop scroll-driven pinned storytelling (unchanged)
  mm.add('(min-width: 721px)', () => {
    const mDefault = models.get('default');
    const mMens = models.get('mens');
    const mMens2 = models.get('mens-printed');
    const mKids = models.get('kids');
    const mKurta = models.get('kurta');

    const wGent = words.get('gentleman');
    const wKids = words.get('kids');
    const wKurta = words.get('kurta');

    gsapLib.set([mMens, mMens2, mKids, mKurta].filter(Boolean), {
      autoAlpha: 0,
      rotateY: 84,
      z: -70,
      scale: 0.94,
      x: 0,
    });
    gsapLib.set(mDefault, { autoAlpha: 1, rotateY: 0, z: 0, scale: 1, x: 0 });
    gsapLib.set(wGent, { autoAlpha: 1, y: 0, scale: 1 });
    gsapLib.set([wKids, wKurta].filter(Boolean), { autoAlpha: 0, y: 26, scale: 0.9 });

    let introTl;
    if (mascot) {
      gsapLib.set(mascot, { autoAlpha: 0, x: -95, y: 8, rotate: -6, scale: 0.88 });
      introTl = gsapLib.timeline({ delay: 0.25 });
      introTl
        .to(mascot, { autoAlpha: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 0.9, ease: 'power3.out' })
        .to(mascot, { rotate: 7, y: -4, duration: 0.45, ease: 'sine.inOut' })
        .to(mascot, { rotate: -4, y: 0, duration: 0.45, ease: 'sine.inOut' })
        .to(mascot, { rotate: 0, scale: 0.86, opacity: 0.85, duration: 0.55, ease: 'power2.out' });
    }

    gsapLib.fromTo(
      mDefault,
      { scale: 0.97, y: 12 },
      { scale: 1, y: 0, duration: 0.9, ease: 'power3.out' }
    );

    let stInstance;
    const tl = gsapLib.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=2200',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.85,
        invalidateOnRefresh: true,
        onUpdate(self) {
          const p = self.progress;
          if (p < 0.14) setCardHighlight(null);
          else if (p < 0.47) setCardHighlight('mens');
          else if (p < 0.72) setCardHighlight('kids');
          else setCardHighlight('kurta');
        },
        onRefresh(self) {
          stInstance = self;
        },
      },
    });
    stInstance = tl.scrollTrigger;

    tl.to(discover, { y: -16, duration: 2.2 }, 0);
    tl.to(invitation, { y: -12, duration: 2.2 }, 0);
    tl.to(wGent, { y: -12, scale: 1.04, duration: 2.2 }, 0);

    tl.to(mDefault, { rotateY: -86, z: -75, scale: 0.93, autoAlpha: 0, duration: 1.4, ease: 'power2.inOut' }, 1.4);
    tl.fromTo(
      mMens,
      { rotateY: 86, z: -75, scale: 0.93, autoAlpha: 0 },
      { rotateY: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.inOut' },
      1.65
    );
    if (mascot) {
      tl.to(mascot, { x: () => hero.clientWidth * 0.11, y: -4, rotate: 5, scale: 0.8, opacity: 0.72, duration: 1.2 }, 1.5);
    }

    tl.to(wGent, { y: -20, scale: 1.08, duration: 1.6 }, 2.9);
    tl.to(mMens, { rotateY: -84, z: -70, scale: 0.94, autoAlpha: 0, duration: 1.3, ease: 'power2.inOut' }, 3.0);
    tl.fromTo(
      mMens2,
      { rotateY: 84, z: -70, scale: 0.94, autoAlpha: 0 },
      { rotateY: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.3, ease: 'power2.inOut' },
      3.25
    );

    tl.to(wGent, { autoAlpha: 0, scale: 1.12, y: -32, duration: 1.2, ease: 'power2.in' }, 4.6);
    tl.fromTo(
      wKids,
      { autoAlpha: 0, y: 28, scale: 0.9 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.3, ease: 'power2.out' },
      5.1
    );
    tl.to(mMens2, { rotateY: -82, x: -45, z: -75, scale: 0.93, autoAlpha: 0, duration: 1.3, ease: 'power2.inOut' }, 4.7);
    tl.fromTo(
      mKids,
      { rotateY: 66, x: 70, z: -60, scale: 0.94, autoAlpha: 0 },
      { rotateY: 0, x: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.out' },
      5.0
    );
    if (mascot) {
      tl.to(mascot, { x: () => hero.clientWidth * 0.72, y: -6, rotate: -6, scale: 0.86, opacity: 0.92, duration: 1.6, ease: 'sine.inOut' }, 4.9);
    }

    tl.to(wKids, { autoAlpha: 0, scale: 1.09, y: -24, duration: 1.1, ease: 'power2.in' }, 7.0);
    tl.fromTo(
      wKurta,
      { autoAlpha: 0, y: 26, scale: 0.9 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.3, ease: 'power2.out' },
      7.4
    );
    tl.to(mKids, { rotateY: -82, x: -45, z: -70, scale: 0.94, autoAlpha: 0, duration: 1.2, ease: 'power2.inOut' }, 7.1);
    tl.fromTo(
      mKurta,
      { rotateY: 86, z: -75, scale: 0.94, autoAlpha: 0 },
      { rotateY: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.out' },
      7.45
    );
    if (mascot) {
      tl.to(
        mascot,
        {
          x: () => Math.max(0, hero.clientWidth - 115),
          y: () => (cardsNav ? Math.max(24, cardsNav.offsetTop - mascot.offsetTop - 76) : 340),
          rotate: 4,
          scale: 0.84,
          opacity: 0.96,
          duration: 1.5,
          ease: 'power2.out',
        },
        7.6
      );
    }

    tl.to({}, { duration: 0.9 }, 9.1);

    if (queryCol && stInstance) {
      const targetProgress = queryCol === 'mens' ? 0.25 : queryCol === 'kids' ? 0.60 : queryCol === 'kurta' ? 0.88 : 0;
      if (targetProgress > 0) {
        requestAnimationFrame(() => {
          ST.refresh();
          window.scrollTo(0, stInstance.start + (stInstance.end - stInstance.start) * targetProgress);
        });
      }
    }

    return () => {
      if (introTl) introTl.kill();
    };
  });

  // Mobile sticky CSS + GSAP ScrollTrigger scrubbed transitions across Men's -> Kids' -> Kurta
  mm.add('(max-width: 720px)', () => {
    const mDefault = models.get('default');
    const mMens = models.get('mens');
    const mMens2 = models.get('mens-printed');
    const mKids = models.get('kids');
    const mKurta = models.get('kurta');

    const wGent = words.get('gentleman');
    const wKids = words.get('kids');
    const wKurta = words.get('kurta');

    gsapLib.set([mMens, mMens2, mKids, mKurta].filter(Boolean), {
      autoAlpha: 0,
      rotateY: 44,
      x: 22,
      scale: 0.95,
    });
    gsapLib.set(mDefault, { autoAlpha: 1, rotateY: 0, x: 0, scale: 1 });
    gsapLib.set(wGent, { autoAlpha: 1, y: 0, scale: 1 });
    gsapLib.set([wKids, wKurta].filter(Boolean), { autoAlpha: 0, y: 18, scale: 0.92 });

    let mobileIntro;
    if (mascot) {
      gsapLib.set(mascot, { autoAlpha: 0, x: -36, rotate: -6, scale: 0.88 });
      mobileIntro = gsapLib.timeline({ delay: 0.15 });
      mobileIntro
        .to(mascot, { autoAlpha: 0.92, x: 0, rotate: 0, scale: 1, duration: 0.65, ease: 'power3.out' })
        .to(mascot, { rotate: 6, duration: 0.35, ease: 'sine.inOut' })
        .to(mascot, { rotate: 0, scale: 0.88, duration: 0.4, ease: 'power2.out' });
    }

    let lastMobileCard = null;
    function syncMobileCard(key) {
      if (key === lastMobileCard) return;
      lastMobileCard = key;
      setCardHighlight(key);
      if (key && cardsNav) {
        const card = cardsNav.querySelector(`[data-collection-card="${key}"]`);
        if (card) {
          const targetLeft = Math.max(0, card.offsetLeft - (cardsNav.clientWidth - card.offsetWidth) / 2);
          cardsNav.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
      }
    }

    let stMobile;
    const mtl = gsapLib.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: scrolly,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate(self) {
          const p = self.progress;
          if (p < 0.12) syncMobileCard(null);
          else if (p < 0.48) syncMobileCard('mens');
          else if (p < 0.74) syncMobileCard('kids');
          else syncMobileCard('kurta');
        },
        onRefresh(self) {
          stMobile = self;
        },
      },
    });
    stMobile = mtl.scrollTrigger;

    // Stage 1A: Knit -> Men's Shirt 1 (Ivory)
    mtl.to(mDefault, { rotateY: -46, x: -20, scale: 0.95, autoAlpha: 0, duration: 1.0, ease: 'power2.inOut' }, 1.1);
    mtl.fromTo(
      mMens,
      { rotateY: 46, x: 20, scale: 0.95, autoAlpha: 0 },
      { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.0, ease: 'power2.out' },
      1.35
    );
    if (mascot) {
      mtl.to(mascot, { x: 10, rotate: 4, opacity: 0.75, duration: 0.9 }, 1.2);
    }

    // Stage 1B: Men's Shirt 1 -> Men's Shirt 2 (Printed)
    mtl.to(wGent, { y: -8, scale: 1.04, duration: 1.2 }, 2.7);
    mtl.to(mMens, { rotateY: -46, x: -20, scale: 0.95, autoAlpha: 0, duration: 0.95, ease: 'power2.inOut' }, 2.8);
    mtl.fromTo(
      mMens2,
      { rotateY: 46, x: 20, scale: 0.95, autoAlpha: 0 },
      { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: 'power2.out' },
      3.05
    );

    // Stage 2: Men's -> Kids' Collection (KIDS + Child Model)
    mtl.to(wGent, { autoAlpha: 0, y: -16, scale: 1.06, duration: 0.9, ease: 'power2.in' }, 4.6);
    mtl.fromTo(
      wKids,
      { autoAlpha: 0, y: 18, scale: 0.92 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.0, ease: 'power2.out' },
      5.0
    );
    mtl.to(mMens2, { rotateY: -46, x: -24, scale: 0.95, autoAlpha: 0, duration: 0.95, ease: 'power2.inOut' }, 4.7);
    mtl.fromTo(
      mKids,
      { rotateY: 42, x: 24, scale: 0.95, autoAlpha: 0 },
      { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.0, ease: 'power2.out' },
      5.0
    );
    if (mascot) {
      mtl.to(mascot, { x: () => Math.max(0, hero.clientWidth - 68), rotate: -5, opacity: 0.92, duration: 1.1 }, 4.9);
    }

    // Stage 3: Kids' -> Kurta Sets (KURTA + Kurta Model)
    mtl.to(wKids, { autoAlpha: 0, y: -16, scale: 1.05, duration: 0.9, ease: 'power2.in' }, 7.0);
    mtl.fromTo(
      wKurta,
      { autoAlpha: 0, y: 18, scale: 0.92 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.0, ease: 'power2.out' },
      7.35
    );
    mtl.to(mKids, { rotateY: -46, x: -24, scale: 0.95, autoAlpha: 0, duration: 0.95, ease: 'power2.inOut' }, 7.1);
    mtl.fromTo(
      mKurta,
      { rotateY: 46, x: 24, scale: 0.95, autoAlpha: 0 },
      { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.0, ease: 'power2.out' },
      7.4
    );
    if (mascot) {
      mtl.to(mascot, { x: () => Math.max(0, hero.clientWidth - 62), rotate: 4, opacity: 0.95, duration: 1.0 }, 7.5);
    }

    mtl.to({}, { duration: 1.0 }, 9.0);

    if (queryCol && stMobile) {
      const targetProgress = queryCol === 'mens' ? 0.25 : queryCol === 'kids' ? 0.60 : queryCol === 'kurta' ? 0.88 : 0;
      if (targetProgress > 0) {
        requestAnimationFrame(() => {
          ST.refresh();
          window.scrollTo(0, stMobile.start + (stMobile.end - stMobile.start) * targetProgress);
        });
      }
    }

    return () => {
      if (mobileIntro) mobileIntro.kill();
    };
  });

  // Recalculate triggers after images, web fonts, load, and orientation changes
  Promise.allSettled(decodePromises).then(() => ST.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ST.refresh());
  }
  window.addEventListener('load', () => ST.refresh(), { once: true });
  let resizeTimer;
  window.addEventListener('orientationchange', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ST.refresh(), 220);
  });
})();

/* bp-wardrobe-rack-3d */
(() => {
  const rack = document.querySelector('.wardrobe-rack');
  if (!rack) return;
  const items = Array.from(rack.querySelectorAll('.rack-item'));
  if (!items.length) return;

  const isTouchLike = () =>
    window.innerWidth <= 720 ||
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  function clearActive(except) {
    items.forEach(item => {
      if (item !== except) item.classList.remove('is-active');
    });
  }

  rack.addEventListener('click', e => {
    const item = e.target.closest('.rack-item');
    if (!item) {
      clearActive(null);
      return;
    }
    if (!isTouchLike()) return;
    e.preventDefault();
    const wasActive = item.classList.contains('is-active');
    clearActive(item);
    item.classList.toggle('is-active', !wasActive);
  });

  document.addEventListener('click', e => {
    if (!rack.contains(e.target)) clearActive(null);
  });
})();
