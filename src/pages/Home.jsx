import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import BrandStory from '../components/BrandStory';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';

const HERO_VIDEOS = [
  encodeURI('/images/hero video/hero vdo.mp4'),
  encodeURI('/images/hero video/hero vdo..mp4'),
];

const HOME_COLLECTION_HEADINGS = {
  'embroidered-shirts': 'EMBROIDERED SHIRTS',
  'china-collar': 'CHINA COLLAR',
  kids: 'KIDS COLLECTION',
};

const COLLECTION_STYLE_OPTIONS = {
  'embroidered-shirts': [
    { slug: 'ivory-bloom', label: 'Ivory Bloom' },
    { slug: 'giraffe', label: 'Giraffe' },
    { slug: 'floral-embroidered', label: 'Floral Embroidered' },
    { slug: 'lavender-bloom', label: 'Lavender Bloom' },
    { slug: 'tortoise-tale-kids-shirt', label: 'Tortoise Tale' },
    { slug: 'ocean-ink', label: 'Ocean Ink' },
    { slug: 'horse-ride', label: 'Horse Ride' },
    { slug: 'golden-fish', label: 'Golden Fish' },
    { slug: 'olive-botanical', label: 'Olive Botanical' },
    { slug: 'palm-breeze', label: 'Palm Breeze' },
    { slug: 'golden-sun', label: 'Golden Sun' },
    { slug: 'meadow-bloom', label: 'Meadow Bloom' },
    { slug: 'botanical-breeze', label: 'Botanical Breeze' },
    { slug: 'cactus-calm', label: 'Cactus Calm' },
    { slug: 'wild-bloom', label: 'Wild Bloom' },
  ],
  'china-collar': [
    { slug: 'forest-loom-china-collar', label: 'Forest Loom' },
    { slug: 'rosewood-loom-china-collar', label: 'Rosewood Loom' },
    { slug: 'sandstone-weave-china-collar', label: 'Sandstone Weave' },
    { slug: 'indigo-loom-china-collar', label: 'Indigo Loom' },
  ],
  kids: [
    { slug: 'little-princess-ball-gown', label: 'Little Princess' },
    { slug: 'little-bloom-waistcoat-set', label: 'Little Bloom' },
    { slug: 'little-ethnic-kids-set', label: 'Little Ethnic' },
    { slug: 'little-ivory-cotton-kids-co-ord-set', label: 'Little Ivory' },
    { slug: 'sandstone-weave-handloom-kids-co-ord-set', label: 'Sandstone Weave' },
    { slug: 'little-indigo-handloom-kids-shirt', label: 'Little Indigo' },
    { slug: 'little-village-kids-shirt', label: 'Little Village' },
    { slug: 'little-garden-kids-shirt', label: 'Little Garden' },
    { slug: 'wild-bloom-kids-shirt', label: 'Wild Bloom' },
    { slug: 'little-hummingbird-kids-shirt', label: 'Little Hummingbird' },
    { slug: 'tortoise-tale-kids-shirt', label: 'Tortoise Tale' },
  ],
};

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
  const videoRefs = useRef([]);
  const switchingVideoRef = useRef(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeRackIndex, setActiveRackIndex] = useState(null);
  const [selectedStyles, setSelectedStyles] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null);
  const { savedIds, toggleSave, addToBag } = useStore();

  useEffect(() => {
    const firstVideo = videoRefs.current[0];
    if (firstVideo) {
      firstVideo.currentTime = 0;
      firstVideo.play().catch(() => {});
    }
  }, []);

  const switchToNextVideo = (currentIdx) => {
    if (switchingVideoRef.current) return;
    switchingVideoRef.current = true;
    const nextIdx = (currentIdx + 1) % HERO_VIDEOS.length;
    const nextVideo = videoRefs.current[nextIdx];
    if (nextVideo) {
      nextVideo.currentTime = 0;
      nextVideo.play().catch(() => {});
    }
    setActiveVideoIndex(nextIdx);
    setTimeout(() => {
      switchingVideoRef.current = false;
    }, 500);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (rackRef.current && !rackRef.current.contains(event.target)) {
        setActiveRackIndex(null);
      }
      if (!event.target.closest('[data-style-dropdown]')) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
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

  const handleHeroCollectionClick = (event) => {
    event.preventDefault();
    const target = document.getElementById('featured-title');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout
      isHome
      title="Brown Panda | Men’s, Kids’ & Kurta Everyday Fashion"
      description="Brown Panda brings together effortless everyday fashion, thoughtful styles and comfortable clothing for men and kids."
    >
      <div className="hero-scrolly" data-hero-scrolly="">
        <section aria-labelledby="home-title" className="hero">
          <div aria-hidden="true" className="hero-video-stage">
            {HERO_VIDEOS.map((src, idx) => (
              <video
                key={src}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                autoPlay={idx === 0}
                className={`hero-video${activeVideoIndex === idx ? ' is-active' : ''}`}
                muted
                onEnded={() => {
                  if (activeVideoIndex === idx) {
                    switchToNextVideo(idx);
                  }
                }}
                onTimeUpdate={(e) => {
                  if (activeVideoIndex !== idx) return;
                  const video = e.currentTarget;
                  if (video.duration && video.duration - video.currentTime <= 0.35) {
                    switchToNextVideo(idx);
                  }
                }}
                playsInline
                preload="auto"
                src={src}
              />
            ))}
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
            <h2 id="home-title">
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
              onClick={handleHeroCollectionClick}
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
              onClick={handleHeroCollectionClick}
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

            <Link
              aria-pressed="false"
              className="hero-collection"
              data-collection-card="kurta"
              to="/collections/china-collar"
            >
              <img
                alt="Forest Loom – China Collar"
                decoding="async"
                height="768"
                loading="lazy"
                sizes="(max-width: 1100px) 85px, 115px"
                src={encodeURI(
                  '/images/Products/china-collar/Forest Loom – China Collar/G1.png'
                )}
                width="512"
              />
              <div>
                <h2>
                  China Collar<span>Collection</span>
                </h2>
                <p>Effortless style, distinctive details.</p>
              </div>
              <span aria-hidden="true" className="hero-collection-plus">
                +
              </span>
            </Link>
          </nav>
        </section>
      </div>

      <BrandStory />

      <section aria-labelledby="featured-title" className="featured section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The pieces you’ll live in</p>
            <h2 id="featured-title">SHOP BY COLLECTION</h2>
          </div>
        </div>

        <div className="bp-compact-collections">
          {COLLECTIONS.map((collection) => {
            const activeSlug = selectedStyles[collection.id] || 'all';
            const styleOptions = COLLECTION_STYLE_OPTIONS[collection.id] || [];
            const activeOption = styleOptions.find((opt) => opt.slug === activeSlug);
            const isOpen = openDropdown === collection.id;
            const displayedProducts =
              activeSlug === 'all'
                ? collection.products.slice(0, 3)
                : collection.products.filter((product) => product.slug === activeSlug);
            const groupHeading =
              HOME_COLLECTION_HEADINGS[collection.id] || collection.shortTitle;

            return (
              <div key={collection.id} className="bp-compact-group">
                <div className="bp-compact-header">
                  <div className="bp-compact-title-wrap">
                    <h3>{groupHeading}</h3>
                    <span className="bp-compact-count">
                      {collection.products.length} styles
                    </span>
                    <div className="bp-style-dropdown" data-style-dropdown="">
                      <button
                        aria-expanded={isOpen}
                        aria-haspopup="listbox"
                        className={`bp-style-trigger${activeSlug !== 'all' ? ' has-selection' : ''}`}
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === collection.id ? null : collection.id
                          )
                        }
                        type="button"
                      >
                        <span>
                          {activeOption ? activeOption.label : 'SELECT STYLE'}
                        </span>
                        <span aria-hidden="true" className="bp-style-caret">
                          ▾
                        </span>
                      </button>
                      {isOpen ? (
                        <ul
                          aria-label={`${groupHeading} styles`}
                          className="bp-style-menu"
                          role="listbox"
                        >
                          <li role="option" aria-selected={activeSlug === 'all'}>
                            <button
                              className={`bp-style-option${activeSlug === 'all' ? ' is-selected' : ''}`}
                              onClick={() => {
                                setSelectedStyles((prev) => ({
                                  ...prev,
                                  [collection.id]: 'all',
                                }));
                                setOpenDropdown(null);
                              }}
                              type="button"
                            >
                              ALL STYLES
                            </button>
                          </li>
                          {styleOptions.map((opt) => {
                            const isSelected = activeSlug === opt.slug;
                            return (
                              <li
                                key={opt.slug}
                                role="option"
                                aria-selected={isSelected}
                              >
                                <button
                                  className={`bp-style-option${isSelected ? ' is-selected' : ''}`}
                                  onClick={() => {
                                    setSelectedStyles((prev) => ({
                                      ...prev,
                                      [collection.id]: opt.slug,
                                    }));
                                    setOpenDropdown(null);
                                  }}
                                  type="button"
                                >
                                  {opt.label}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                  <Link className="bp-view-all" to={collection.path}>
                    VIEW ALL
                  </Link>
                </div>

                <div className="bp-compact-grid">
                  {displayedProducts.map((product) => {
                    const isSaved = savedIds.includes(product.id);
                    const productUrl = `/collections/${product.collectionId}/${product.slug}`;
                    return (
                      <article
                        key={product.id}
                        className="product-card"
                        data-category={product.categoryLabel}
                        data-product-card={product.id}
                      >
                        <div className="product-picture">
                          <span className="product-tag">{product.categoryLabel}</span>
                          <Link aria-label={`View ${product.name}`} to={productUrl}>
                            <img
                              alt={product.name}
                              decoding="async"
                              height="1200"
                              loading="lazy"
                              src={product.primaryImage}
                              width="800"
                            />
                          </Link>
                          <button
                            aria-label={
                              isSaved
                                ? `Remove ${product.name} from saved`
                                : `Save ${product.name}`
                            }
                            aria-pressed={isSaved}
                            className="save-button"
                            data-save={product.id}
                            onClick={() => toggleSave(product.id, product.name)}
                            type="button"
                          >
                            <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
                          </button>
                          <button
                            className="quick-add"
                            data-quick-add={product.id}
                            onClick={() => addToBag(product.name)}
                            type="button"
                          >
                            Quick add +
                          </button>
                        </div>
                        <div className="product-caption">
                          <div>
                            <Link to={productUrl}>{product.name}</Link>
                            <p>{product.categoryLabel}</p>
                          </div>
                          <span className="product-price">{product.price}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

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
          <a className="button light" href="#featured-title">
            See the lookbook
          </a>
        </div>
      </section>
    </Layout>
  );
}
