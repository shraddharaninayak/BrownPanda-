import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Layout from '../components/Layout';
import BrandStory from '../components/BrandStory';
import { useStore } from '../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PRODUCTS = [
  {
    id: 'transit-coat',
    badge: 'Men’s',
    category: 'Outerwear',
    title: 'Men’s Floral Shirt',
    subtitle: 'Men’s Shirts · Relaxed Fit',
    price: '₹999',
    image: '/images/prod-mens-floral-shirt.webp',
  },
  {
    id: 'form-jacket',
    badge: 'Kids’',
    category: 'Outerwear',
    title: 'Boys’ White Shirt & Shorts Set',
    subtitle: 'Kids’ Wear · Cotton Blend',
    price: '₹999',
    image: '/images/prod-boys-shirt-shorts.webp',
  },
  {
    id: 'weight-tee',
    badge: 'Men’s',
    category: 'Tops',
    title: 'Men’s Printed Shirt',
    subtitle: 'Men’s Shirts · Camp Collar',
    price: '₹999',
    image: '/images/prod-mens-printed-shirt.webp',
  },
  {
    id: 'off-duty-sweat',
    badge: 'Ethnic',
    category: 'Tops',
    title: 'Boys’ White Kurta Set',
    subtitle: 'Kids’ Ethnic Wear · Festive',
    price: '₹999',
    image: '/images/prod-boys-kurta-set.webp',
  },
];

const RACK_ITEMS = [
  {
    label: 'Men’s Collection — Men’s Floral Linen Shirt',
    src: '/images/rack/mens/mens-floral-ivory.webp',
  },
  {
    label: 'Kids’ Collection — Kids’ Coordinated Outfit',
    src: '/images/rack/kids/kids-coord-slate.webp',
  },
  {
    label: 'Kurta Sets — Traditional Espresso Kurta',
    src: '/images/rack/kurta/kurta-espresso-brown.webp',
  },
  {
    label: 'Men’s Collection — Men’s Printed Camp Shirt',
    src: '/images/rack/mens/mens-printed-sand.webp',
  },
  {
    label: 'Kids’ Collection — Boys’ Oatmeal Shirt',
    src: '/images/rack/kids/kids-boy-oatmeal.webp',
  },
  {
    label: 'Kurta Sets — Classic Almond Kurta Set',
    src: '/images/rack/kurta/kurta-almond-classic.webp',
  },
  {
    label: 'Men’s Collection — Men’s Sage Casual Shirt',
    src: '/images/rack/mens/mens-sage-olive.webp',
  },
  {
    label: 'Kids’ Collection — Kids’ Casual Shirt',
    src: '/images/rack/kids/kids-casual-rosewood.webp',
  },
  {
    label: 'Kurta Sets — Charcoal Ethnic Kurta Set',
    src: '/images/rack/kurta/kurta-charcoal-ethnic.webp',
  },
  {
    label: 'Men’s Collection — Men’s Essential White Shirt',
    src: '/images/rack/mens/mens-casual-white.webp',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const rackRef = useRef(null);
  const heroStRef = useRef(null);
  const [activeRackIndex, setActiveRackIndex] = useState(null);
  const { savedIds, toggleSave, addToBag } = useStore();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const stage = hero.querySelector('[data-hero-stage]');
    const cardsNav = hero.querySelector('.hero-collections');
    const cards = [...hero.querySelectorAll('[data-collection-card]')];
    if (!stage || !cards.length) return;

    const mascot = hero.querySelector('[data-hero-mascot]');
    const discover = hero.querySelector('.hero-discover');
    const invitation = hero.querySelector('.hero-invitation');
    const models = new Map(
      [...stage.querySelectorAll('[data-hero-model]')].map((el) => [
        el.dataset.heroModel,
        el,
      ])
    );
    const words = new Map(
      [...hero.querySelectorAll('[data-hero-word]')].map((el) => [
        el.dataset.heroWord,
        el,
      ])
    );

    const decodePromises = [
      ...models.values(),
      mascot ? mascot.querySelector('img') : null,
    ]
      .filter(Boolean)
      .map((img) =>
        typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve()
      );

    function setCardHighlight(key) {
      cards.forEach((c) => {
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

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const params = new URLSearchParams(window.location.search);
    const queryCol = params.get('collection');

    if (reducedMotion.matches) {
      if (queryCol === 'kids') applyStaticHero('kids', 'kids', 'kids');
      else if (queryCol === 'kurta') applyStaticHero('kurta', 'kurta', 'kurta');
      else if (queryCol === 'mens') applyStaticHero('mens', 'gentleman', 'mens');
      else applyStaticHero('default', 'gentleman', null);
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();

    mm.add('(min-width: 721px)', () => {
      const mDefault = models.get('default');
      const mMens = models.get('mens');
      const mMens2 = models.get('mens-printed');
      const mKids = models.get('kids');
      const mKurta = models.get('kurta');

      const wGent = words.get('gentleman');
      const wKids = words.get('kids');
      const wKurta = words.get('kurta');

      gsap.set([mMens, mMens2, mKids, mKurta].filter(Boolean), {
        autoAlpha: 0,
        rotateY: 84,
        z: -70,
        scale: 0.94,
        x: 0,
      });
      gsap.set(mDefault, { autoAlpha: 1, rotateY: 0, z: 0, scale: 1, x: 0 });
      gsap.set(wGent, { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set([wKids, wKurta].filter(Boolean), { autoAlpha: 0, y: 26, scale: 0.9 });

      let introTl;
      if (mascot) {
        gsap.set(mascot, { autoAlpha: 0, x: -95, y: 8, rotate: -6, scale: 0.88 });
        introTl = gsap.timeline({ delay: 0.25 });
        introTl
          .to(mascot, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          })
          .to(mascot, { rotate: 7, y: -4, duration: 0.45, ease: 'sine.inOut' })
          .to(mascot, { rotate: -4, y: 0, duration: 0.45, ease: 'sine.inOut' })
          .to(mascot, {
            rotate: 0,
            scale: 0.86,
            opacity: 0.85,
            duration: 0.55,
            ease: 'power2.out',
          });
      }

      gsap.fromTo(
        mDefault,
        { scale: 0.97, y: 12 },
        { scale: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );

      let stInstance;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=2200',
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          refreshPriority: 2,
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
            heroStRef.current = self;
          },
        },
      });
      stInstance = tl.scrollTrigger;
      heroStRef.current = stInstance;

      tl.to(discover, { y: -16, duration: 2.2 }, 0);
      tl.to(invitation, { y: -12, duration: 2.2 }, 0);
      tl.to(wGent, { y: -12, scale: 1.04, duration: 2.2 }, 0);

      tl.to(
        mDefault,
        { rotateY: -86, z: -75, scale: 0.93, autoAlpha: 0, duration: 1.4, ease: 'power2.inOut' },
        1.4
      );
      tl.fromTo(
        mMens,
        { rotateY: 86, z: -75, scale: 0.93, autoAlpha: 0 },
        { rotateY: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.inOut' },
        1.65
      );
      if (mascot) {
        tl.to(
          mascot,
          { x: () => hero.clientWidth * 0.11, y: -4, rotate: 5, scale: 0.8, opacity: 0.72, duration: 1.2 },
          1.5
        );
      }

      tl.to(wGent, { y: -20, scale: 1.08, duration: 1.6 }, 2.9);
      tl.to(
        mMens,
        { rotateY: -84, z: -70, scale: 0.94, autoAlpha: 0, duration: 1.3, ease: 'power2.inOut' },
        3.0
      );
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
      tl.to(
        mMens2,
        { rotateY: -82, x: -45, z: -75, scale: 0.93, autoAlpha: 0, duration: 1.3, ease: 'power2.inOut' },
        4.7
      );
      tl.fromTo(
        mKids,
        { rotateY: 66, x: 70, z: -60, scale: 0.94, autoAlpha: 0 },
        { rotateY: 0, x: 0, z: 0, scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.out' },
        5.0
      );
      if (mascot) {
        tl.to(
          mascot,
          { x: () => hero.clientWidth * 0.72, y: -6, rotate: -6, scale: 0.86, opacity: 0.92, duration: 1.6, ease: 'sine.inOut' },
          4.9
        );
      }

      tl.to(wKids, { autoAlpha: 0, scale: 1.09, y: -24, duration: 1.1, ease: 'power2.in' }, 7.0);
      tl.fromTo(
        wKurta,
        { autoAlpha: 0, y: 26, scale: 0.9 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.3, ease: 'power2.out' },
        7.4
      );
      tl.to(
        mKids,
        { rotateY: -82, x: -45, z: -70, scale: 0.94, autoAlpha: 0, duration: 1.2, ease: 'power2.inOut' },
        7.1
      );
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
        const targetProgress =
          queryCol === 'mens'
            ? 0.25
            : queryCol === 'kids'
              ? 0.6
              : queryCol === 'kurta'
                ? 0.88
                : 0;
        if (targetProgress > 0) {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            window.scrollTo(
              0,
              stInstance.start + (stInstance.end - stInstance.start) * targetProgress
            );
          });
        }
      }

      return () => {
        if (introTl) introTl.kill();
      };
    });

    mm.add('(max-width: 720px)', () => {
      const mDefault = models.get('default');
      const mMens = models.get('mens');
      const mMens2 = models.get('mens-printed');
      const mKids = models.get('kids');
      const mKurta = models.get('kurta');

      const wGent = words.get('gentleman');
      const wKids = words.get('kids');
      const wKurta = words.get('kurta');

      gsap.set([mMens, mMens2, mKids, mKurta].filter(Boolean), {
        autoAlpha: 0,
        rotateY: 46,
        x: 20,
        scale: 0.96,
      });
      gsap.set(mDefault, { autoAlpha: 1, rotateY: 0, x: 0, scale: 1 });
      gsap.set(wGent, { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set([wKids, wKurta].filter(Boolean), { autoAlpha: 0, y: 16, scale: 0.92 });

      let mobileIntro;
      if (mascot) {
        gsap.set(mascot, { autoAlpha: 0, x: -32, rotate: -6, scale: 0.88 });
        mobileIntro = gsap.timeline({ delay: 0.15 });
        mobileIntro
          .to(mascot, { autoAlpha: 0.92, x: 0, rotate: 0, scale: 1, duration: 0.6, ease: 'power3.out' })
          .to(mascot, { rotate: 6, duration: 0.3, ease: 'sine.inOut' })
          .to(mascot, { rotate: 0, scale: 0.88, duration: 0.35, ease: 'power2.out' });
      }

      let lastMobileCard = null;
      function syncMobileCard(key) {
        if (key === lastMobileCard) return;
        lastMobileCard = key;
        setCardHighlight(key);
        if (key && cardsNav) {
          const card = cardsNav.querySelector(`[data-collection-card="${key}"]`);
          if (card) {
            const targetLeft = Math.max(
              0,
              card.offsetLeft - (cardsNav.clientWidth - card.offsetWidth) / 2
            );
            cardsNav.scrollTo({ left: targetLeft, behavior: 'smooth' });
          }
        }
      }

      const mtl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () => '+=' + Math.round(Math.max(1350, hero.offsetHeight * 2.0)),
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          refreshPriority: 1,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.12) syncMobileCard(null);
            else if (p < 0.46) syncMobileCard('mens');
            else if (p < 0.72) syncMobileCard('kids');
            else syncMobileCard('kurta');
          },
          onRefresh(self) {
            heroStRef.current = self;
          },
        },
      });
      heroStRef.current = mtl.scrollTrigger;

      mtl.to(
        mDefault,
        { rotateY: -48, x: -18, scale: 0.95, autoAlpha: 0, duration: 1.1, ease: 'power2.inOut' },
        1.1
      );
      mtl.fromTo(
        mMens,
        { rotateY: 48, x: 18, scale: 0.95, autoAlpha: 0 },
        { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power2.out' },
        1.35
      );
      if (mascot) {
        mtl.to(mascot, { x: 12, rotate: 4, opacity: 0.78, duration: 1.0 }, 1.2);
      }

      mtl.to(wGent, { y: -6, scale: 1.03, duration: 1.2 }, 2.7);
      mtl.to(
        mMens,
        { rotateY: -48, x: -18, scale: 0.95, autoAlpha: 0, duration: 1.0, ease: 'power2.inOut' },
        2.8
      );
      mtl.fromTo(
        mMens2,
        { rotateY: 48, x: 18, scale: 0.95, autoAlpha: 0 },
        { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.0, ease: 'power2.out' },
        3.05
      );

      mtl.to(wGent, { autoAlpha: 0, y: -14, scale: 1.06, duration: 1.0, ease: 'power2.in' }, 4.6);
      mtl.fromTo(
        wKids,
        { autoAlpha: 0, y: 16, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out' },
        5.0
      );
      mtl.to(
        mMens2,
        { rotateY: -46, x: -20, scale: 0.95, autoAlpha: 0, duration: 1.0, ease: 'power2.inOut' },
        4.7
      );
      mtl.fromTo(
        mKids,
        { rotateY: 44, x: 20, scale: 0.95, autoAlpha: 0 },
        { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power2.out' },
        5.0
      );
      if (mascot) {
        mtl.to(
          mascot,
          { x: () => Math.max(0, hero.clientWidth - 66), rotate: -5, opacity: 0.92, duration: 1.1 },
          4.9
        );
      }

      mtl.to(wKids, { autoAlpha: 0, y: -14, scale: 1.05, duration: 1.0, ease: 'power2.in' }, 7.0);
      mtl.fromTo(
        wKurta,
        { autoAlpha: 0, y: 16, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out' },
        7.35
      );
      mtl.to(
        mKids,
        { rotateY: -46, x: -20, scale: 0.95, autoAlpha: 0, duration: 1.0, ease: 'power2.inOut' },
        7.1
      );
      mtl.fromTo(
        mKurta,
        { rotateY: 48, x: 20, scale: 0.95, autoAlpha: 0 },
        { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power2.out' },
        7.4
      );
      if (mascot) {
        mtl.to(
          mascot,
          { x: () => Math.max(0, hero.clientWidth - 60), rotate: 4, opacity: 0.95, duration: 1.0 },
          7.5
        );
      }

      mtl.to({}, { duration: 0.8 }, 9.2);

      return () => {
        if (mobileIntro) mobileIntro.kill();
      };
    });

    Promise.allSettled(decodePromises).then(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });

    let resizeTimer;
    const onOrientationChange = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 220);
    };
    window.addEventListener('orientationchange', onOrientationChange);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('load', onLoad);
      window.removeEventListener('orientationchange', onOrientationChange);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (rackRef.current && !rackRef.current.contains(event.target)) {
        setActiveRackIndex(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleRackItemClick = (event, index) => {
    const isTouchLike =
      window.innerWidth <= 720 ||
      window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (!isTouchLike) return;
    event.preventDefault();
    setActiveRackIndex((prev) => (prev === index ? null : index));
  };

  const handleHeroCollectionClick = (event, collectionKey) => {
    event.preventDefault();
    const st = heroStRef.current;
    if (!st) return;
    const progressMap = { mens: 0.25, kids: 0.6, kurta: 0.88 };
    const targetProgress = progressMap[collectionKey] ?? 0;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <Layout
      isHome
      title="Brown Panda | Men’s, Kids’ & Kurta Everyday Fashion"
      description="Brown Panda brings together effortless everyday fashion, thoughtful styles and comfortable clothing for men and kids."
    >
      <div className="hero-scrolly" data-hero-scrolly="">
        <section aria-labelledby="home-title" className="hero" ref={heroRef}>
          <h1 id="home-title">
            <span className="hero-bg-word is-active" data-hero-word="gentleman">
              GENTLEMAN
            </span>
            <span
              aria-hidden="true"
              className="hero-bg-word hero-bg-word--short"
              data-hero-word="kids"
            >
              KIDS
            </span>
            <span
              aria-hidden="true"
              className="hero-bg-word hero-bg-word--short"
              data-hero-word="kurta"
            >
              KURTA
            </span>
          </h1>

          <div aria-hidden="true" className="hero-mascot" data-hero-mascot="">
            <img
              alt=""
              decoding="async"
              height="421"
              loading="eager"
              src="/images/brown-panda-mascot.png"
              width="536"
            />
          </div>

          <div className="hero-model-stage" data-hero-stage="">
            <img
              alt="Model in a dusty pink knit sweater and charcoal trousers"
              className="hero-model is-active"
              data-hero-model="default"
              decoding="sync"
              fetchPriority="high"
              height="1200"
              loading="eager"
              sizes="(max-width: 720px) 100vw, 55vw"
              src="/images/_astro/knit-portrait.TIS35rU8_byjOM.webp"
              srcSet="/images/_astro/knit-portrait.TIS35rU8_vSMmm.webp 400w, /images/_astro/knit-portrait.TIS35rU8_2vl2Sr.webp 650w, /images/_astro/knit-portrait.TIS35rU8_byjOM.webp 800w"
              width="800"
            />
            <img
              alt="Male model wearing an ivory embroidered shirt from Brown Panda Men’s Collection"
              className="hero-model"
              data-hero-model="mens"
              decoding="async"
              height="1200"
              loading="eager"
              src="/images/hero-mens-shirt.webp"
              width="800"
            />
            <img
              alt="Male model wearing a botanical printed camp-collar shirt from Brown Panda Men’s Collection"
              className="hero-model"
              data-hero-model="mens-printed"
              decoding="async"
              height="1200"
              loading="eager"
              src="/images/hero-mens-printed.webp"
              width="800"
            />
            <img
              alt="Child model wearing an ivory mandarin-collar shirt from Brown Panda Kids’ Collection"
              className="hero-model"
              data-hero-model="kids"
              decoding="async"
              height="1200"
              loading="eager"
              src="/images/hero-kids.webp"
              width="800"
            />
            <img
              alt="Male model wearing an earthy taupe kurta set from Brown Panda Kurta Sets"
              className="hero-model"
              data-hero-model="kurta"
              decoding="async"
              height="1200"
              loading="eager"
              src="/images/hero-kurta.webp"
              width="800"
            />
          </div>

          <div className="hero-discover">
            <a aria-label="Discover the everyday edit" className="hero-edit-preview" href="#featured-title">
              <img
                alt=""
                decoding="async"
                height="887"
                loading="lazy"
                sizes="90px"
                src="/images/_astro/street.PhMBAYk3_1A3hzT.webp"
                srcSet="/images/_astro/street.PhMBAYk3_8WrNc.webp 160w, /images/_astro/street.PhMBAYk3_CGVBq.webp 250w"
                width="1774"
              />
              <span>THE EVERYDAY EDIT</span>
            </a>
            <p className="hero-edit-count">
              Everyday style.
              <br />
              <span>Your way.</span>
            </p>
            <p className="hero-edit-note">Thoughtfully chosen styles for every little moment.</p>
          </div>

          <div className="hero-invitation">
            <p className="hero-kicker">A little less ordinary.</p>
            <h2>
              Good clothes.
              <br />
              Room to be you.
            </h2>
            <p>Relaxed styles, versatile silhouettes, and everyday essentials made for you.</p>
            <a className="button" href="#featured-title">
              Shop the collection
            </a>
            <a className="hero-lookbook-link" href="#notes-title">
              Explore the collection
            </a>
          </div>

          <nav aria-label="Shop by collection" className="hero-collections">
            <a
              aria-pressed="false"
              className="hero-collection"
              data-collection-card="mens"
              href="#featured-title"
              onClick={(e) => handleHeroCollectionClick(e, 'mens')}
            >
              <img
                alt=""
                decoding="async"
                height="768"
                loading="lazy"
                sizes="(max-width: 1100px) 85px, 115px"
                src="/images/_astro/transit-coat.BfyiwODU_ZSKmQ5.webp"
                srcSet="/images/_astro/transit-coat.BfyiwODU_2mJtH0.webp 160w, /images/_astro/transit-coat.BfyiwODU_toul0.webp 250w"
                width="512"
              />
              <div>
                <h2>
                  Men’s<span>Collection</span>
                </h2>
                <p>Everyday essentials, effortless style.</p>
              </div>
              <span aria-hidden="true" className="hero-collection-plus">
                +
              </span>
            </a>

            <a
              aria-pressed="false"
              className="hero-collection"
              data-collection-card="kids"
              href="#featured-title"
              onClick={(e) => handleHeroCollectionClick(e, 'kids')}
            >
              <img
                alt=""
                decoding="async"
                height="768"
                loading="lazy"
                sizes="(max-width: 1100px) 85px, 115px"
                src="/images/kids-collection.webp"
                width="512"
              />
              <div>
                <h2>
                  Kids’<span>Collection</span>
                </h2>
                <p>Little styles, big personalities.</p>
              </div>
              <span aria-hidden="true" className="hero-collection-plus">
                +
              </span>
            </a>

            <a
              aria-pressed="false"
              className="hero-collection"
              data-collection-card="kurta"
              href="#featured-title"
              onClick={(e) => handleHeroCollectionClick(e, 'kurta')}
            >
              <img
                alt=""
                decoding="async"
                height="768"
                loading="lazy"
                sizes="(max-width: 1100px) 85px, 115px"
                src="/images/kurta-sets.webp"
                width="512"
              />
              <div>
                <h2>
                  Kurta<span>Sets</span>
                </h2>
                <p>Traditional charm, effortless style.</p>
              </div>
              <span aria-hidden="true" className="hero-collection-plus">
                +
              </span>
            </a>
          </nav>
        </section>
      </div>

      <BrandStory />

      <section aria-labelledby="featured-title" className="featured section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The pieces you’ll live in</p>
            <h2 id="featured-title">A new kind of everyday.</h2>
          </div>
          <a className="text-link" href="#notes-title">
            View the collection →
          </a>
        </div>

        <div className="product-grid">
          {FEATURED_PRODUCTS.map((product) => {
            const isSaved = savedIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="product-card"
                data-category={product.category}
                data-product-card={product.id}
              >
                <div className="product-picture">
                  <span className="product-tag">{product.badge}</span>
                  <a aria-label={`View ${product.title}`} href="#featured-title">
                    <img
                      alt={product.title}
                      decoding="async"
                      height="1200"
                      loading="lazy"
                      src={product.image}
                      width="800"
                    />
                  </a>
                  <button
                    aria-label={isSaved ? `Remove ${product.title} from saved` : `Save ${product.title}`}
                    aria-pressed={isSaved}
                    className="save-button"
                    data-save={product.id}
                    onClick={() => toggleSave(product.id, product.title)}
                    type="button"
                  >
                    <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
                  </button>
                  <button
                    className="quick-add"
                    data-quick-add={product.id}
                    onClick={() => addToBag(product.title)}
                    type="button"
                  >
                    Quick add +
                  </button>
                </div>
                <div className="product-caption">
                  <div>
                    <a href="#featured-title">{product.title}</a>
                    <p>{product.subtitle}</p>
                  </div>
                  <span className="product-price">{product.price}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="campaign-title" className="campaign">
        <img
          alt="Male model seated in an off-white linen casual shirt and charcoal trousers"
          decoding="async"
          height="941"
          loading="lazy"
          src="/images/campaign-banner.webp"
          width="1672"
        />
        <div>
          <p className="eyebrow">A change of pace</p>
          <h2 id="campaign-title">
            Less routine.
            <br />
            More possibility.
          </h2>
          <p>
            New shapes. Familiar comfort.
            <br />
            Clothes that leave room for you.
          </p>
          <a className="button" href="#notes-title">
            Explore off-duty
          </a>
        </div>
      </section>

      <section aria-labelledby="notes-title" className="wardrobe-rack" ref={rackRef}>
        <div aria-label="Hanging Brown Panda clothing collection" className="wardrobe-rail-wrap">
          <div aria-hidden="true" className="wardrobe-rail"></div>
          <div className="wardrobe-track">
            <div className="wardrobe-set">
              {RACK_ITEMS.map((item, idx) => (
                <a
                  key={item.src}
                  aria-label={item.label}
                  className={`rack-item${activeRackIndex === idx ? ' is-active' : ''}`}
                  aria-disabled="true"
                  onClick={(e) => handleRackItemClick(e, idx)}
                >
                  <img
                    alt={item.label}
                    decoding="async"
                    height="720"
                    loading="eager"
                    src={item.src}
                    width="560"
                  />
                </a>
              ))}
            </div>
            <div className="wardrobe-set" aria-hidden="true">
              {RACK_ITEMS.map((item, idx) => (
                <span
                  key={`dup-${item.src}`}
                  className={`rack-item${activeRackIndex === idx + RACK_ITEMS.length ? ' is-active' : ''}`}
                  onClick={(e) => handleRackItemClick(e, idx + RACK_ITEMS.length)}
                >
                  <img
                    alt=""
                    decoding="async"
                    height="720"
                    loading="eager"
                    src={item.src}
                    width="560"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
        <h2 className="wardrobe-heading" id="notes-title">
          A wardrobe should fit into your life. Leave room for the rest.
        </h2>
      </section>

      <section aria-labelledby="street-title" className="street-story">
        <img
          alt="Three male models wearing Brown Panda menswear on architectural concrete steps"
          decoding="async"
          height="887"
          loading="lazy"
          src="/images/lookbook-banner.webp"
          width="1774"
        />
        <div>
          <p className="eyebrow">Worn out. In the best way.</p>
          <h2 id="street-title">
            Take the long
            <br />
            way back.
          </h2>
          <a className="button light" href="#featured-title">
            See the lookbook
          </a>
        </div>
      </section>
    </Layout>
  );
}
