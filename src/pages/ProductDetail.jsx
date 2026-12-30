import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { getProductBySlug } from '../data/collections';
import { useStore } from '../context/StoreContext';

const ADULT_SIZES = ['S', 'M', 'L', 'XL'];
const KIDS_SIZES = ['3–4 Yrs', '5–6 Yrs', '7–8 Yrs', '9–10 Yrs'];

function getCollectionCopy(collectionId, productName) {
  if (collectionId === 'china-collar') {
    return {
      shortDesc: `${productName} pairs a structured China collar silhouette with textured handloom cotton for effortless everyday wear.`,
      description: `Cut for breathable all-day comfort, ${productName} features a clean mandarin collar, tonal button placket, and relaxed tailoring that transitions smoothly from daytime to evening.`,
      fabric: 'Breathable textured cotton handloom weave.',
      fit: 'Relaxed everyday fit tailored for movement. Available in Men’s sizes S, M, L, and XL.',
      care: 'Gentle cold wash with mild detergent. Dry in shade and warm iron on reverse to preserve the handloom texture.',
    };
  }
  if (collectionId === 'kids') {
    return {
      shortDesc: `${productName} is crafted in soft, breathable cotton for comfortable all-day play and everyday outings.`,
      description: `Designed for little adventures, ${productName} combines gentle skin-friendly cotton with thoughtful Brown Panda detailing and easy movement.`,
      fabric: 'Soft, breathable cotton fabric suited for warm weather and sensitive skin.',
      fit: 'Easy, comfortable kids fit with room to move. Available in ages 3–4 Yrs, 5–6 Yrs, 7–8 Yrs, and 9–10 Yrs.',
      care: 'Machine wash cold on gentle cycle with similar colours. Line dry in shade; warm iron if needed.',
    };
  }
  return {
    shortDesc: `${productName} brings together pure cotton comfort and signature Brown Panda embroidery for effortless everyday style.`,
    description: `Tailored in a relaxed camp-collar silhouette, ${productName} showcases detailed Brown Panda embroidery on breathable cotton built for warm-weather ease.`,
    fabric: 'Breathable pure cotton weave with detailed thread embroidery.',
    fit: 'Relaxed everyday fit cut for breathability. Available in Men’s sizes S, M, L, and XL.',
    care: 'Gentle cold wash inside out with mild detergent. Dry in shade and iron on reverse around embroidery.',
  };
}

export default function ProductDetail() {
  const { collectionId, productSlug } = useParams();
  const navigate = useNavigate();
  const match = getProductBySlug(collectionId, productSlug);
  const { savedIds, toggleSave, addToBag } = useStore();

  const isKids = collectionId === 'kids';
  const sizeOptions = isKids ? KIDS_SIZES : ADULT_SIZES;

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizeOptions[1]);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setQuantity(1);
    setIsZoomed(false);
    setSelectedSize(collectionId === 'kids' ? KIDS_SIZES[1] : ADULT_SIZES[1]);
  }, [collectionId, productSlug]);

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSizeGuideOpen]);

  const relatedProducts = useMemo(() => {
    if (!match) return [];
    return match.collection.products
      .filter((item) => item.id !== match.product.id)
      .slice(0, 4);
  }, [match]);

  if (!match) {
    return <Navigate to={collectionId ? `/collections/${collectionId}` : '/'} replace />;
  }

  const { collection, product } = match;
  const isSaved = savedIds.includes(product.id);
  const activeImage = product.images[activeIndex] || product.primaryImage;
  const copy = getCollectionCopy(collection.id, product.name);
  const shortDescText = product.shortDescription || copy.shortDesc;
  const fullDescParagraphs = (product.description || copy.description)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const highlights = Array.isArray(product.highlights) ? product.highlights : [];

  const handlePrev = () => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const handleStageMouseMove = (event) => {
    if (!isZoomed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleAddToBag = () => {
    addToBag(product, { size: selectedSize, quantity });
  };

  const handleBuyNow = () => {
    addToBag(product, { size: selectedSize, quantity });
    navigate('/bag');
  };

  return (
    <Layout
      title={`${product.name} | ${collection.shortTitle} | Brown Panda`}
      description={`${product.name} from ${collection.shortTitle} at Brown Panda.`}
    >
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={collection.path}>{collection.shortTitle}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="product-detail bp-detail-section">
        {/* Left: Product Gallery */}
        <div className="bp-detail-gallery">
          <div
            className={`detail-image-wrap bp-detail-stage${isZoomed ? ' is-zoomed' : ''}`}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleStageMouseMove}
          >
            <img
              alt={`${product.name} — view ${activeIndex + 1}`}
              onClick={() => setIsZoomed((prev) => !prev)}
              src={activeImage}
              style={
                isZoomed
                  ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                  : undefined
              }
            />

            <button
              aria-label={isZoomed ? 'Reset image zoom' : 'Zoom in on product image'}
              aria-pressed={isZoomed}
              className="bp-zoom-toggle"
              onClick={() => setIsZoomed((prev) => !prev)}
              type="button"
            >
              {isZoomed ? 'Reset Zoom −' : 'Zoom +'}
            </button>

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
                  onClick={() => {
                    setIsZoomed(false);
                    setActiveIndex(idx);
                  }}
                  type="button"
                >
                  <img alt="" decoding="async" loading="lazy" src={imgSrc} />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Product Information */}
        <div className="detail-copy bp-detail-info">
          <p className="eyebrow">{collection.shortTitle}</p>

          <div className="detail-heading">
            <h1>{product.name}</h1>
            <button
              aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              aria-pressed={isSaved}
              className="detail-save"
              onClick={() => toggleSave(product.id, product.name)}
              type="button"
            >
              <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
            </button>
          </div>

          <div className="bp-pdp-price-row">
            <span className="bp-pdp-price">{product.price}</span>
            {product.mrp ? <span className="bp-pdp-mrp">{product.mrp}</span> : null}
            {product.discount ? <span className="bp-pdp-discount">{product.discount}</span> : null}
            <span className="bp-pdp-stock">Available to order</span>
          </div>

          <p className="bp-pdp-short-desc">{shortDescText}</p>

          {/* Size Selection */}
          <div className="bp-pdp-sizes">
            <div className="size-heading">
              <span>
                {isKids ? 'Age / Size' : 'Size'}: <strong>{selectedSize}</strong>
              </span>
              <button
                className="text-link"
                onClick={() => setIsSizeGuideOpen(true)}
                type="button"
              >
                Size Guide
              </button>
            </div>

            <div aria-label="Select size" className="bp-size-pills" role="group">
              {sizeOptions.map((size) => (
                <button
                  key={size}
                  aria-pressed={selectedSize === size}
                  className={`bp-size-pill${selectedSize === size ? ' is-selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Purchase Actions */}
          <div className="bp-pdp-purchase">
            <div className="purchase-row">
              <div aria-label="Quantity" className="quantity-stepper">
                <button
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  type="button"
                >
                  −
                </button>
                <output aria-live="polite">{quantity}</output>
                <button
                  aria-label="Increase quantity"
                  disabled={quantity >= 10}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  type="button"
                >
                  +
                </button>
              </div>

              <button
                className="button bp-pdp-add-btn"
                onClick={handleAddToBag}
                type="button"
              >
                Add to Bag
              </button>
            </div>

            <div className="bp-pdp-secondary-actions">
              <button
                className="button bp-pdp-buy-btn"
                onClick={handleBuyNow}
                type="button"
              >
                Buy Now
              </button>
              <button
                aria-pressed={isSaved}
                className="bp-pdp-wishlist-btn"
                onClick={() => toggleSave(product.id, product.name)}
                type="button"
              >
                {isSaved ? '♥ Saved in Wishlist' : '♡ Add to Wishlist'}
              </button>
            </div>
          </div>

          <p className="delivery-note">
            Free pan-India shipping · Easy size exchanges &amp; returns
          </p>

          {/* Expandable Product Information Sections */}
          <div className="product-accordions bp-pdp-accordions">
            <details open>
              <summary>Product Description</summary>
              <div className="bp-pdp-desc-stack">
                {fullDescParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {highlights.length > 0 ? (
                  <div className="bp-pdp-highlights-wrap">
                    <p className="bp-pdp-highlights-label">Product Highlights</p>
                    <ul className="bp-pdp-highlights">
                      {highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </details>

            <details>
              <summary>Fabric and Material</summary>
              <p>{copy.fabric}</p>
            </details>

            <details>
              <summary>Fit and Size Details</summary>
              <p>{copy.fit}</p>
              <p>
                <button
                  className="text-link"
                  onClick={() => setIsSizeGuideOpen(true)}
                  type="button"
                >
                  Open {isKids ? 'Kids’' : 'Men’s'} Size Guide
                </button>
              </p>
            </details>

            <details>
              <summary>Care Instructions</summary>
              <p>{copy.care}</p>
            </details>

            <details>
              <summary>Delivery Information</summary>
              <p>
                Complimentary shipping across India on all orders. Visit our{' '}
                <Link className="text-link" to="/shipping">
                  Shipping &amp; Delivery
                </Link>{' '}
                page for dispatch and tracking details.
              </p>
            </details>

            <details>
              <summary>Returns and Exchange Policy</summary>
              <p>
                Easy returns and size exchanges across India for unworn items with original Brown
                Panda tags. See our{' '}
                <Link className="text-link" to="/returns">
                  Returns &amp; Exchanges
                </Link>{' '}
                page for eligibility details.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 ? (
        <section
          aria-labelledby="related-products-title"
          className="recommended section bp-pdp-related"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">FROM {collection.shortTitle.toUpperCase()}</p>
              <h2 id="related-products-title">YOU MAY ALSO LIKE</h2>
            </div>
            <Link className="text-link" to={collection.path}>
              View All {collection.shortTitle}
            </Link>
          </div>

          <div className="bp-product-grid">
            {relatedProducts.map((item) => {
              const itemSaved = savedIds.includes(item.id);
              const itemUrl = `/collections/${item.collectionId}/${item.slug}`;
              return (
                <article key={item.id} className="bp-product-card">
                  <div className="bp-product-media">
                    <Link aria-label={`View ${item.name}`} to={itemUrl}>
                      <img
                        alt={item.name}
                        decoding="async"
                        loading="lazy"
                        src={item.primaryImage}
                      />
                    </Link>
                    <button
                      aria-label={
                        itemSaved
                          ? `Remove ${item.name} from wishlist`
                          : `Save ${item.name} to wishlist`
                      }
                      aria-pressed={itemSaved}
                      className="save-button"
                      onClick={() => toggleSave(item.id, item.name)}
                      type="button"
                    >
                      <span aria-hidden="true">{itemSaved ? '♥' : '♡'}</span>
                    </button>
                  </div>
                  <div className="bp-product-meta">
                    <div>
                      <Link className="bp-product-title" to={itemUrl}>
                        {item.name}
                      </Link>
                      <p className="bp-product-sub">{collection.shortTitle}</p>
                    </div>
                    <span className="bp-pdp-related-price">{item.price}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Size Guide Modal */}
      {isSizeGuideOpen ? (
        <div
          className="bp-search-backdrop"
          onClick={() => setIsSizeGuideOpen(false)}
          role="presentation"
        >
          <div
            aria-label="Size Guide"
            aria-modal="true"
            className="bp-search-modal bp-size-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
          >
            <div className="dialog-top">
              <div>
                <p className="eyebrow">FIT &amp; MEASUREMENTS</p>
                <h2>{isKids ? 'Kids’ Size Guide' : 'Men’s Size Guide'}</h2>
              </div>
              <button
                aria-label="Close size guide"
                className="close-dialog"
                onClick={() => setIsSizeGuideOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>

            <p className="small-copy">
              Brown Panda silhouettes are cut for everyday breathability and effortless comfort. All
              measurements below are in centimetres.
            </p>

            <div className="table-scroll">
              {isKids ? (
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Age</th>
                      <th scope="col">Chest (cm)</th>
                      <th scope="col">Waist (cm)</th>
                      <th scope="col">Height (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">3–4 Yrs</th>
                      <td>56–59</td>
                      <td>52–54</td>
                      <td>98–104</td>
                    </tr>
                    <tr>
                      <th scope="row">5–6 Yrs</th>
                      <td>60–63</td>
                      <td>55–57</td>
                      <td>110–116</td>
                    </tr>
                    <tr>
                      <th scope="row">7–8 Yrs</th>
                      <td>64–68</td>
                      <td>58–61</td>
                      <td>122–128</td>
                    </tr>
                    <tr>
                      <th scope="row">9–10 Yrs</th>
                      <td>69–74</td>
                      <td>62–65</td>
                      <td>134–140</td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Size</th>
                      <th scope="col">Chest (cm)</th>
                      <th scope="col">Waist (cm)</th>
                      <th scope="col">Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">S</th>
                      <td>94–99</td>
                      <td>78–83</td>
                      <td>71</td>
                    </tr>
                    <tr>
                      <th scope="row">M</th>
                      <td>100–105</td>
                      <td>84–89</td>
                      <td>73</td>
                    </tr>
                    <tr>
                      <th scope="row">L</th>
                      <td>106–111</td>
                      <td>90–95</td>
                      <td>75</td>
                    </tr>
                    <tr>
                      <th scope="row">XL</th>
                      <td>112–118</td>
                      <td>96–102</td>
                      <td>77</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </Layout>
  );
}
