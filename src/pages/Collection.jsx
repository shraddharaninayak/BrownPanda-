import { Link, Navigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { COLLECTIONS, getCollectionById } from '../data/collections';
import { useStore } from '../context/StoreContext';

export default function Collection() {
  const { collectionId } = useParams();
  const collection = getCollectionById(collectionId);
  const { savedIds, toggleSave } = useStore();

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  return (
    <Layout
      title={`${collection.shortTitle} | Brown Panda`}
      description={`Explore ${collection.shortTitle} at Brown Panda.`}
    >
      <section className="collection-heading section">
        <nav aria-label="Breadcrumb" className="bp-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{collection.shortTitle}</span>
        </nav>
        <p className="eyebrow">{collection.products.length} Styles</p>
        <h1>{collection.title}</h1>
        <nav aria-label="Collections" className="bp-collection-tabs">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              className={`bp-collection-tab${col.id === collection.id ? ' is-active' : ''}`}
              to={col.path}
            >
              {col.shortTitle}
            </Link>
          ))}
        </nav>
      </section>

      <section aria-label={collection.shortTitle} className="collection-section section">
        <div className="bp-product-grid">
          {collection.products.map((product) => {
            const isSaved = savedIds.includes(product.id);
            const productUrl = `/collections/${collection.id}/${product.slug}`;
            return (
              <article key={product.id} className="bp-product-card">
                <div className="bp-product-media">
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
                      isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`
                    }
                    aria-pressed={isSaved}
                    className="save-button"
                    onClick={() => toggleSave(product.id, product.name)}
                    type="button"
                  >
                    <span aria-hidden="true">{isSaved ? '♥' : '♡'}</span>
                  </button>
                </div>
                <div className="bp-product-meta">
                  <div>
                    <Link className="bp-product-title" to={productUrl}>
                      {product.name}
                    </Link>
                    <p className="bp-product-sub">{collection.shortTitle}</p>
                  </div>
                  <span className="bp-product-photos">{product.images.length} photos</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
