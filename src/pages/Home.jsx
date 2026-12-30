import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import BrandMarquee from '../components/BrandMarquee';
import ShopByCategory from '../components/ShopByCategory';
import AdultCollection from '../components/AdultCollection';
import KidsCollection from '../components/KidsCollection';
import BrandStory from '../components/BrandStory';

const HERO_SLIDES = [
  {
    id: 'ivory-bloom',
    kicker: 'EMBROIDERED SHIRTS · IVORY BLOOM',
    headline: 'Everyday, with a little detail.',
    headlineLead: 'Everyday, with a',
    headlineAccent: 'little detail.',
    description: 'Pure cotton comfort with delicate floral embroidery.',
    ctaLabel: 'Shop Ivory Bloom',
    ctaTo: '/collections/embroidered-shirts/ivory-bloom',
    secondaryLabel: 'Explore Collection',
    secondaryTo: '/collections/embroidered-shirts',
    image: '/images/hero-slides/slide-1-ivory-bloom.jpg',
    alt: 'Model wearing the Brown Panda Ivory Bloom embroidered shirt in a sunlit sandstone courtyard',
    mobilePosition: '68% 14%',
  },
  {
    id: 'china-collar',
    kicker: 'CHINA COLLAR COLLECTION',
    headline: 'A timeless kind of ease.',
    headlineLead: 'A timeless kind',
    headlineAccent: 'of ease.',
    description: 'Distinctive details, effortless everyday style.',
    ctaLabel: 'Explore China Collar',
    ctaTo: '/collections/china-collar',
    secondaryLabel: 'Shop Rosewood Loom',
    secondaryTo: '/collections/china-collar/rosewood-loom-china-collar',
    image: '/images/hero-slides/slide-2-china-collar.jpg',
    alt: 'Model wearing the Brown Panda Rosewood Loom China Collar shirt in an architectural stone courtyard',
    mobilePosition: '70% 14%',
  },
  {
    id: 'palm-breeze',
    kicker: 'EMBROIDERED SHIRTS · PALM BREEZE',
    headline: 'Made for slower days.',
    headlineLead: 'Made for',
    headlineAccent: 'slower days.',
    description: 'Breathable cotton with subtle tropical detailing.',
    ctaLabel: 'Shop Palm Breeze',
    ctaTo: '/collections/embroidered-shirts/palm-breeze',
    secondaryLabel: 'Explore Collection',
    secondaryTo: '/collections/embroidered-shirts',
    image: '/images/hero-slides/slide-3-palm-breeze.jpg',
    alt: 'Model wearing the Brown Panda Palm Breeze embroidered shirt on a sunlit tropical veranda',
    mobilePosition: '70% 14%',
  },
  {
    id: 'golden-fish',
    kicker: 'EMBROIDERED SHIRTS · GOLDEN FISH',
    headline: 'Wear something unexpected.',
    headlineLead: 'Wear something',
    headlineAccent: 'unexpected.',
    description: 'Artistic embroidery meets everyday comfort.',
    ctaLabel: 'Discover the Shirt',
    ctaTo: '/collections/embroidered-shirts/golden-fish',
    secondaryLabel: 'Explore Collection',
    secondaryTo: '/collections/embroidered-shirts',
    image: '/images/hero-slides/slide-4-golden-fish.jpg',
    alt: 'Model wearing the Brown Panda Golden Fish embroidered shirt in a warm terracotta courtyard',
    mobilePosition: '70% 14%',
  },
  {
    id: 'kids-collection',
    kicker: 'KIDS COLLECTION · LITTLE VILLAGE',
    headline: 'Little styles, big personalities.',
    headlineLead: 'Little styles, big',
    headlineAccent: 'personalities.',
    description: 'Comfortable cotton made for little adventures.',
    ctaLabel: 'Explore Kids',
    ctaTo: '/collections/kids',
    secondaryLabel: 'Shop Little Village',
    secondaryTo: '/collections/kids/little-village-kids-shirt',
    image: '/images/hero-slides/slide-5-kids-collection.jpg',
    alt: 'Child model wearing the Brown Panda Little Village kids shirt in a sunlit garden courtyard',
    mobilePosition: '70% 16%',
  },
];

const RACK_ITEMS = [
  {
    label: 'Embroidered Shirts — Ivory Bloom',
    src: '/images/rack/products/ivory-bloom.webp',
  },
  {
    label: 'China Collar — Forest Loom',
    src: '/images/rack/products/forest-loom.webp',
  },
  {
    label: 'Kids Collection — Little Bloom Waistcoat',
    src: '/images/rack/products/little-bloom.webp',
  },
  {
    label: 'Embroidered Shirts — Floral Embroidered',
    src: '/images/rack/products/floral-embroidered.webp',
  },
  {
    label: 'China Collar — Indigo Loom',
    src: '/images/rack/products/indigo-loom.webp',
  },
  {
    label: 'Kids Collection — Little Indigo Handloom Shirt',
    src: '/images/rack/products/little-indigo.webp',
  },
  {
    label: 'China Collar — Rosewood Loom',
    src: '/images/rack/products/rosewood-loom.webp',
  },
];

export default function Home() {
  const rackRef = useRef(null);
  const touchStartXRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [activeRackIndex, setActiveRackIndex] = useState(null);

  useEffect(() => {
    if (isSliderPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isSliderPaused]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleHeroTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) {
      handleNextSlide();
    } else {
      handlePrevSlide();
    }
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (rackRef.current && !rackRef.current.contains(event.target)) {
        setActiveRackIndex(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, []);

  const handleRackItemClick = (event, index) => {
    const isTouchLike =
      window.innerWidth <= 720 ||
      window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (!isTouchLike) return;
    event.preventDefault();
    setActiveRackIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Layout
      isHome
      title="Brown Panda | Men’s & Kids’ Everyday Fashion"
      description="Brown Panda brings together effortless everyday fashion, thoughtful styles and comfortable clothing for men and kids."
    >
      <BrandMarquee />
      <div className="hero-scrolly" data-hero-scrolly="">
        <section
          aria-label="Featured Brown Panda campaigns"
          aria-roledescription="carousel"
          className="hero hero-slider"
          onBlurCapture={() => setIsSliderPaused(false)}
          onFocusCapture={() => setIsSliderPaused(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrevSlide();
            if (e.key === 'ArrowRight') handleNextSlide();
          }}
          onMouseEnter={() => setIsSliderPaused(true)}
          onMouseLeave={() => setIsSliderPaused(false)}
          onTouchEnd={handleHeroTouchEnd}
          onTouchStart={handleHeroTouchStart}
        >
          <div className="hero-slides-track">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <article
                  key={slide.id}
                  aria-hidden={!isActive}
                  aria-label={`${idx + 1} of ${HERO_SLIDES.length}: ${slide.headline}`}
                  aria-roledescription="slide"
                  className={`hero-slide hero-slide--${slide.id}${isActive ? ' is-active' : ''}`}
                  style={{ '--hero-mobile-pos': slide.mobilePosition }}
                >
                  <div className="hero-slide-media">
                    <img
                      alt={slide.alt}
                      className="hero-slide-img"
                      decoding="async"
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      src={slide.image}
                    />
                  </div>

                  <div className="hero-slide-content">
                    <p className="hero-kicker">{slide.kicker}</p>
                    <h2 className="hero-slide-title">
                      {slide.headlineLead}{' '}
                      <span className="hero-slide-title-accent">{slide.headlineAccent}</span>
                    </h2>
                    <p className="hero-slide-desc">{slide.description}</p>
                    {isActive ? (
                      <div className="hero-slide-actions">
                        <Link className="button" to={slide.ctaTo}>
                          {slide.ctaLabel}
                        </Link>
                        <Link className="hero-lookbook-link" to={slide.secondaryTo}>
                          {slide.secondaryLabel}
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            aria-label="Previous campaign slide"
            className="hero-slider-arrow hero-slider-arrow--prev"
            onClick={handlePrevSlide}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.75"
              viewBox="0 0 24 24"
              width="20"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            aria-label="Next campaign slide"
            className="hero-slider-arrow hero-slider-arrow--next"
            onClick={handleNextSlide}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.75"
              viewBox="0 0 24 24"
              width="20"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div aria-label="Choose a campaign slide" className="hero-slider-dots" role="tablist">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                aria-selected={idx === activeSlide}
                className={`hero-slider-dot${idx === activeSlide ? ' is-active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                role="tab"
                type="button"
              />
            ))}
          </div>
        </section>
      </div>

      <ShopByCategory />

      <AdultCollection />

      <KidsCollection />

      <BrandStory />

      <section aria-labelledby="campaign-title" className="campaign">
        <img
          alt="Male model seated in the Brown Panda Rosewood Loom China Collar striped shirt and beige linen trousers"
          decoding="async"
          height="941"
          loading="lazy"
          src="/images/campaign-banner-rosewood.jpg"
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
          <Link className="button" to="/collections/china-collar">
            Explore China Collar
          </Link>
        </div>
      </section>

      <section aria-labelledby="notes-title" className="wardrobe-rack" ref={rackRef}>
        <div aria-label="Hanging Brown Panda clothing collection" className="wardrobe-rail-wrap">
          <div aria-hidden="true" className="wardrobe-rail"></div>
          <div className="wardrobe-track">
            <div className="wardrobe-set">
              {RACK_ITEMS.map((item, idx) => (
                <div
                  key={item.src}
                  className={`rack-item${activeRackIndex === idx ? ' is-active' : ''}`}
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
                </div>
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
                    loading="lazy"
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
          alt="Two male models and a little girl wearing Brown Panda outfits in a warm rustic stone courtyard"
          decoding="async"
          height="887"
          loading="lazy"
          src="/images/lookbook-courtyard.jpg"
          width="1774"
        />
        <div>
          <p className="eyebrow">Worn out. In the best way.</p>
          <h2 id="street-title">
            Take the long
            <br />
            way back.
          </h2>
          <Link className="button light" to="/shop">
            Shop All Styles
          </Link>
        </div>
      </section>
    </Layout>
  );
}
