import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/collections';
import { useStore } from '../context/StoreContext';

const RAIL_PIECES = [
  {
    slug: 'ivory-bloom',
    collectionId: 'embroidered-shirts',
    rackImage: '/images/rack/products/ivory-bloom.webp',
    bgGradient: 'linear-gradient(180deg, #EFECE6 0%, #E7CEC9 100%)',
    modalBg: '#EFE4E1',
    shortLabel: 'Ivory Bloom',
  },
  {
    slug: 'forest-loom-china-collar',
    collectionId: 'china-collar',
    rackImage: '/images/rack/products/forest-loom.webp',
    bgGradient: 'linear-gradient(180deg, #DCECEB 0%, #B4D2D0 100%)',
    modalBg: '#E1ECEB',
    shortLabel: 'Forest Loom',
  },
  {
    slug: 'little-bloom-waistcoat-set',
    collectionId: 'kids',
    rackImage: '/images/rack/products/little-bloom.webp',
    bgGradient: 'linear-gradient(180deg, #EFE6D9 0%, #DECBB2 100%)',
    modalBg: '#EFE8DD',
    shortLabel: 'Little Bloom',
  },
  {
    slug: 'floral-embroidered',
    collectionId: 'embroidered-shirts',
    rackImage: '/images/rack/products/floral-embroidered.webp',
    bgGradient: 'linear-gradient(180deg, #E3E6E9 0%, #C7CDD3 100%)',
    modalBg: '#E6E9EC',
    shortLabel: 'Floral Embroidered',
  },
  {
    slug: 'indigo-loom-china-collar',
    collectionId: 'china-collar',
    rackImage: '/images/rack/products/indigo-loom.webp',
    bgGradient: 'linear-gradient(180deg, #D9E2EA 0%, #B8C7D6 100%)',
    modalBg: '#DFE6EE',
    shortLabel: 'Indigo Loom',
  },
  {
    slug: 'little-indigo-handloom-kids-shirt',
    collectionId: 'kids',
    rackImage: '/images/rack/products/little-indigo.webp',
    bgGradient: 'linear-gradient(180deg, #EDE0D4 0%, #D9BFA8 100%)',
    modalBg: '#EFE5DC',
    shortLabel: 'Little Indigo',
  },
  {
    slug: 'rosewood-loom-china-collar',
    collectionId: 'china-collar',
    rackImage: '/images/rack/products/rosewood-loom.webp',
    bgGradient: 'linear-gradient(180deg, #EEDAD6 0%, #DBB9B2 100%)',
    modalBg: '#F0E1DE',
    shortLabel: 'Rosewood Loom',
  },
];

const DEFAULT_BG = 'linear-gradient(180deg, #EFECE6 0%, #DED8CC 100%)';

export default function HeroRail() {
  const { addToBag } = useStore();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [modalIdx, setModalIdx] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');

  const railItems = RAIL_PIECES.map((piece) => {
    const product =
      ALL_PRODUCTS.find(
        (p) => p.slug === piece.slug && p.collectionId === piece.collectionId
      ) || ALL_PRODUCTS[0];
    return { ...piece, product };
  });

  const activePiece = hoveredIdx !== null ? railItems[hoveredIdx] : null;
  const modalPiece = modalIdx !== null ? railItems[modalIdx] : null;

  useEffect(() => {
    if (modalPiece?.product) {
      const sizes = modalPiece.product.sizes || ['S', 'M', 'L', 'XL'];
      setSelectedSize(sizes[1] || sizes[0] || '');
    }
  }, [modalIdx, modalPiece]);

  useEffect(() => {
    if (modalIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalIdx(null);
      if (e.key === 'ArrowRight') setModalIdx((prev) => (prev + 1) % railItems.length);
      if (e.key === 'ArrowLeft')
        setModalIdx((prev) => (prev === 0 ? railItems.length - 1 : prev - 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalIdx, railItems.length]);

  const handlePrevModal = () => {
    setModalIdx((prev) => (prev === 0 ? railItems.length - 1 : prev - 1));
  };

  const handleNextModal = () => {
    setModalIdx((prev) => (prev + 1) % railItems.length);
  };

  const nextModalPiece =
    modalIdx !== null ? railItems[(modalIdx + 1) % railItems.length] : null;

  const handleGarmentClick = (idx) => {
    const isTouchLike =
      window.innerWidth <= 900 ||
      window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouchLike && hoveredIdx !== idx) {
      setHoveredIdx(idx);
      return;
    }
    setModalIdx(idx);
  };

  return (
    <>
      <section
        aria-label="On the rail featured collection"
        className="vy-hero-rail"
        style={{ background: activePiece ? activePiece.bgGradient : DEFAULT_BG }}
      >
        <div className="vy-rail-top-meta">
          <span>ON THE RAIL</span>
          <span aria-hidden="true" className="vy-rail-divider">|</span>
          <span>BROWN PANDA · EVERYDAY DEPARTMENT</span>
        </div>

        <div className="vy-rail-stage">
          <div aria-hidden="true" className="vy-rail-bar">
            <span className="vy-rail-cap vy-rail-cap--left" />
            <span className="vy-rail-cap vy-rail-cap--right" />
          </div>

          <div className="vy-rail-garments" role="list">
            {railItems.map((item, idx) => {
              const isActive = hoveredIdx === idx;
              return (
                <button
                  key={item.slug}
                  aria-label={`Preview ${item.product.name}`}
                  className={`vy-rail-item${isActive ? ' is-active' : ''}`}
                  onClick={() => handleGarmentClick(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  role="listitem"
                  type="button"
                >
                  <img
                    alt={item.product.name}
                    decoding="async"
                    loading="eager"
                    src={item.rackImage}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="vy-rail-caption-wrap">
          <h1 className={`vy-rail-title${activePiece ? ' is-crimson' : ''}`}>
            {activePiece ? activePiece.shortLabel : 'Seven pieces. One rail.'}
          </h1>
          <p className="vy-rail-sub">
            {activePiece
              ? `${activePiece.product.categoryLabel} · ${activePiece.product.price} — Click to view`
              : 'Hover to turn · Click to view'}
          </p>

          <div aria-label="Select a featured piece" className="vy-rail-dots" role="tablist">
            {railItems.map((item, idx) => (
              <button
                key={item.slug}
                aria-label={`Highlight ${item.shortLabel}`}
                aria-selected={hoveredIdx === idx}
                className={`vy-rail-dot${hoveredIdx === idx ? ' is-active' : ''}`}
                onClick={() => setModalIdx(idx)}
                onMouseEnter={() => setHoveredIdx(idx)}
                role="tab"
                type="button"
              />
            ))}
          </div>
        </div>
      </section>

      {modalPiece ? (
        <div
          aria-label={modalPiece.product.name}
          aria-modal="true"
          className="vy-showcase-backdrop"
          onClick={() => setModalIdx(null)}
          role="dialog"
        >
          <div
            className="vy-showcase-modal"
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: modalPiece.modalBg }}
          >
            <button
              aria-label="Close product showcase"
              className="vy-showcase-close"
              onClick={() => setModalIdx(null)}
              type="button"
            >
              ✕
            </button>

            <div className="vy-showcase-grid">
              <div className="vy-showcase-media">
                <img
                  alt={modalPiece.product.name}
                  src={modalPiece.product.primaryImage}
                />
                <Link
                  className="vy-showcase-expand"
                  onClick={() => setModalIdx(null)}
                  to={`/collections/${modalPiece.product.collectionId}/${modalPiece.product.slug}`}
                >
                  View Full Gallery ↗
                </Link>
              </div>

              <div className="vy-showcase-info">
                <p className="vy-showcase-index">
                  {String(modalIdx + 1).padStart(2, '0')} / {String(railItems.length).padStart(2, '0')}
                </p>

                <h2 className="vy-showcase-title">{modalPiece.product.name}</h2>
                <p className="vy-showcase-cat">{modalPiece.product.categoryLabel}</p>
                <p className="vy-showcase-price">{modalPiece.product.price}</p>

                {modalPiece.product.shortDescription ? (
                  <p className="vy-showcase-desc">{modalPiece.product.shortDescription}</p>
                ) : null}

                <div className="vy-showcase-color">
                  <span className="vy-color-dot" />
                  <span>{modalPiece.product.color || 'IVORY / OFF-WHITE'}</span>
                </div>

                <div className="vy-showcase-sizes">
                  <span className="vy-size-label">SIZE</span>
                  <div className="vy-size-row" role="group" aria-label="Select size">
                    {(modalPiece.product.sizes || ['S', 'M', 'L', 'XL']).map((size) => (
                      <button
                        key={size}
                        aria-pressed={selectedSize === size}
                        className={`vy-size-btn${selectedSize === size ? ' is-selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                        type="button"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  className="vy-crimson-cta"
                  onClick={() => addToBag(modalPiece.product, { size: selectedSize, quantity: 1 })}
                  type="button"
                >
                  Add to bag — {modalPiece.product.price}
                </button>

                <div className="vy-showcase-nav">
                  <div className="vy-showcase-arrows">
                    <button
                      aria-label="Previous piece"
                      className="vy-circle-arrow"
                      onClick={handlePrevModal}
                      type="button"
                    >
                      ←
                    </button>
                    <span className="vy-showcase-counter">
                      <strong>{String(modalIdx + 1).padStart(2, '0')}</strong> /{' '}
                      {String(railItems.length).padStart(2, '0')}
                    </span>
                    <button
                      aria-label="Next piece"
                      className="vy-circle-arrow"
                      onClick={handleNextModal}
                      type="button"
                    >
                      →
                    </button>
                  </div>

                  {nextModalPiece ? (
                    <button
                      className="vy-next-piece-pill"
                      onClick={handleNextModal}
                      type="button"
                    >
                      <span>{nextModalPiece.shortLabel}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
