import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { getProductBySlug } from '../data/collections';
import { useStore } from '../context/StoreContext';

export default function ProductDetail() {
  const { collectionId, productSlug } = useParams();
  const match = getProductBySlug(collectionId, productSlug);
  const { savedIds, toggleSave } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [collectionId, productSlug]);

  if (!match) {
    return <Navigate to={collectionId ? `/collections/${collectionId}` : '/'} replace />;
  }

  const { collection, product } = match;
  const isSaved = savedIds.includes(product.id);
  const activeImage = product.images[activeIndex] || product.primaryImage;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Layout
      title={`${product.name} | ${collection.shortTitle} | Brown Panda`}
      description={`${product.name} from the ${collection.shortTitle} at Brown Panda.`}
    >
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={collection.path}>{collection.shortTitle}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="product-detail bp-detail-section">
        <div className="bp-detail-gallery">
          <div className="detail-image-wrap bp-detail-stage">
            <img alt={`${product.name} — view ${activeIndex + 1}`} src={activeImage} />
            {product.images.length > 1 ? (
              <>
                <button
                  aria-label="Previous image"
                  className="bp-gallery-nav bp-gallery-nav--prev"
                  onClick={handlePrev}
                  type="button"
                >
                  ‹
                </button>
                <button
                  aria-label="Next image"
                  className="bp-gallery-nav bp-gallery-nav--next"
                  onClick={handleNext}
                  type="button"
                >
                  ›
                </button>
                <span className="detail-image-note">
                  {activeIndex + 1} / {product.images.length}
                </span>
              </>
            ) : null}
          </div>

          {product.images.length > 1 ? (
            <div className="bp-detail-thumbs" role="list">
              {product.images.map((imgSrc, idx) => (
                <button
                  key={imgSrc}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  aria-pressed={idx === activeIndex}
                  className={`bp-detail-thumb${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  type="button"
                >
                  <img alt="" decoding="async" loading="lazy" src={imgSrc} />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="detail-copy">
          <p className="eyebrow">{collection.shortTitle}</p>
          <div className="detail-heading">
            <h1>{product.name}</h1>
            <button
              aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
              aria-pressed={isSaved}
              className="detail-save"
              onClick={() => toggleSave(product.id, product.name)}
              type="button"
            >
              <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
            </button>
          </div>

          <p className="bp-detail-count">
            {product.images.length} {product.images.length === 1 ? 'photograph' : 'photographs'} in
            this look
          </p>

          <div className="bp-detail-actions">
            <Link className="button" to={collection.path}>
              ← Back to {collection.shortTitle}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
