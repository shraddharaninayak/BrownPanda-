import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_PRODUCTS } from '../data/collections';
import { useStore } from '../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

const DECK_CONFIG = [
  { slug: 'ivory-bloom', collectionId: 'embroidered-shirts', backColor: '#A82920' },
  { slug: 'indigo-loom-china-collar', collectionId: 'china-collar', backColor: '#1D3B58' },
  { slug: 'palm-breeze', collectionId: 'embroidered-shirts', backColor: '#9B4022' },
  { slug: 'forest-loom-china-collar', collectionId: 'china-collar', backColor: '#2E4A3E' },
  { slug: 'golden-fish', collectionId: 'embroidered-shirts', backColor: '#426682' },
  { slug: 'little-village-kids-shirt', collectionId: 'kids', backColor: '#8B6B36' },
];

export default function PlayingCardDeck() {
  const { addToBag } = useStore();
  const sectionRef = useRef(null);

  const initialCards = DECK_CONFIG.map((cfg, i) => {
    const product =
      ALL_PRODUCTS.find(
        (p) => p.slug === cfg.slug && p.collectionId === cfg.collectionId
      ) || ALL_PRODUCTS[i];
    return {
      ...cfg,
      indexLabel: String(i + 1).padStart(2, '0'),
      product,
    };
  });

  const [cards, setCards] = useState(initialCards);
  const [flippedIds, setFlippedIds] = useState(() => new Set());

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1101px)', () => {
        const dealCards = gsap.utils.toArray('.vy-card-deal', section);
        const header = section.querySelector('.vy-deck-header');

        if (header) {
          gsap.fromTo(
            header,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
                end: 'top 62%',
                scrub: 0.55,
              },
            }
          );
        }

        if (dealCards.length) {
          gsap.fromTo(
            dealCards,
            {
              x: (i) => (2.5 - i) * 189,
              y: (i) => (5 - i) * -3.5 + 24,
              rotation: (i) => (2.5 - i) * -2.1,
              scale: 0.94,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              ease: 'power2.out',
              stagger: { each: 0.03, from: 'center' },
              scrollTrigger: {
                trigger: section,
                start: 'top 86%',
                end: 'center 52%',
                scrub: 0.65,
              },
            }
          );
        }
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const toggleFlip = (id) => {
    setFlippedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleShuffle = () => {
    setFlippedIds(new Set());
    setCards((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  };

  return (
    <section aria-labelledby="deck-title" className="vy-deck-section" ref={sectionRef}>
      <div className="vy-deck-inner">
        <header className="vy-deck-header">
          <div>
            <p className="vy-eyebrow">THE DECK — SIX PIECES</p>
            <h2 className="vy-deck-title" id="deck-title">
              Ready-to-wear
            </h2>
          </div>

          <div className="vy-deck-controls">
            <button className="vy-shuffle-btn" onClick={handleShuffle} type="button">
              <span aria-hidden="true">↻</span>
              <span>SHUFFLE</span>
            </button>
            <Link className="vy-see-all-link" to="/shop">
              SEE ALL <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <div className="vy-deck-fan">
          {cards.map((card, idx) => {
            const isFlipped = flippedIds.has(card.product.id);
            const productUrl = `/collections/${card.product.collectionId}/${card.product.slug}`;
            const defaultSize = card.product.sizes?.[1] || card.product.sizes?.[0] || '';
            const tiltDeg = (idx - 2.5) * 2.1;
            const offsetY = Math.abs(idx - 2.5) * 5;

            return (
              <div
                key={card.product.id}
                className={`vy-card-slot${isFlipped ? ' is-flipped' : ''}`}
                style={{
                  '--card-tilt': `${tiltDeg}deg`,
                  '--card-offset-y': `${offsetY}px`,
                }}
              >
                <div className="vy-card-deal">
                  <div
                    aria-label={`${card.product.name} — click to flip card`}
                    className="vy-card-3d"
                    onClick={() => toggleFlip(card.product.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(card.product.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    {/* Card Front */}
                    <div className="vy-card-face vy-card-front">
                      <span className="vy-card-corner vy-card-corner--tl">
                        {card.indexLabel}
                      </span>

                      <div className="vy-card-photo">
                        <img
                          alt={card.product.name}
                          decoding="async"
                          loading="lazy"
                          src={card.product.primaryImage}
                        />
                      </div>

                      <div className="vy-card-front-meta">
                        <h3>{card.product.name}</h3>
                        <p>{card.product.categoryLabel}</p>
                      </div>

                      <span aria-hidden="true" className="vy-card-corner vy-card-corner--br">
                        {card.indexLabel}
                      </span>
                    </div>

                    {/* Card Back */}
                    <div
                      className="vy-card-face vy-card-back"
                      style={{ backgroundColor: card.backColor }}
                    >
                      <div className="vy-card-back-frame">
                        <div className="vy-card-back-top">
                          <span>NO. {card.indexLabel}</span>
                          <span>{card.product.categoryLabel}</span>
                        </div>

                        <div className="vy-card-back-body">
                          <h3>{card.product.name}</h3>
                          <p>
                            {card.product.shortDescription ||
                              'Breathable cotton crafted for effortless everyday comfort.'}
                          </p>
                        </div>

                        <div className="vy-card-back-bottom">
                          <span className="vy-card-back-price">{card.product.price}</span>
                          <div className="vy-card-back-actions">
                            <Link
                              className="vy-card-view-btn"
                              onClick={(e) => e.stopPropagation()}
                              to={productUrl}
                            >
                              VIEW PIECE <span aria-hidden="true">→</span>
                            </Link>
                            <button
                              className="vy-card-bag-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToBag(card.product, { size: defaultSize, quantity: 1 });
                              }}
                              type="button"
                            >
                              + Add to Bag
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div aria-hidden="true" className="vy-deck-legend">
          <span>① HOVER TO LIFT</span>
          <span>② CLICK TO FLIP</span>
          <span>③ SHUFFLE THE DECK</span>
        </div>
      </div>
    </section>
  );
}
