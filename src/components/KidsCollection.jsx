import { Link } from 'react-router-dom';
import { getCollectionById } from '../data/collections';
import { useStore } from '../context/StoreContext';

const FEATURED_KIDS_SLUGS = [
  'little-village-kids-shirt',
  'little-bloom-waistcoat-set',
  'little-garden-kids-shirt',
];

export default function KidsCollection() {
  const { savedIds, toggleSave } = useStore();
  const kidsCol = getCollectionById('kids');

  if (!kidsCol) return null;

  const products = FEATURED_KIDS_SLUGS.map((slug) =>
    kidsCol.products.find((p) => p.slug === slug)
  ).filter(Boolean);

  return (
    <section
      aria-labelledby="kids-collection-title"
      className="bp-adult-section bp-kids-section section"
      id="kids-collection"
    >
      <div className="bp-adult-inner">
        <div className="bp-adult-cat-bar bp-kids-header-bar">
          <div>
            <p className="eyebrow">KIDSWEAR</p>
            <h2 className="bp-kids-heading" id="kids-collection-title">
              KIDS COLLECTION
            </h2>
            <p className="bp-adult-desc">
              Comfortable, breathable cotton styles made for little adventures.
            </p>
          </div>
          <Link className="bp-adult-view-all" to="/collections/kids">
            Explore Kids
          </Link>
        </div>

        <div className="bp-adult-grid">
          {products.map((product) => {
            const isSaved = savedIds.includes(product.id);
            const productUrl = `/collections/${product.collectionId}/${product.slug}`;
            return (
              <article key={product.id} className="bp-adult-card">
                <div className="bp-adult-media">
                  <Link aria-label={`View ${product.name}`} to={productUrl}>
                    <img
                      alt={product.name}
                      decoding="async"
                      loading="lazy"
                      src={product.primaryImage}
                    />
                  </Link>
                  <button
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    aria-pressed={isSaved}
                    className="save-button"
                    onClick={() => toggleSave(product.id, product.name)}
                    type="button"
                  >
                    <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
                  </button>
                </div>

                <div className="bp-adult-meta">
                  <div className="bp-adult-meta-top">
                    <Link className="bp-adult-name" to={productUrl}>
                      {product.name}
                    </Link>
                    <span className="bp-adult-price">{product.price}</span>
                  </div>
                  <p className="bp-adult-cat-label">Kids Collection</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
