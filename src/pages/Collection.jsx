import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import FilterToolbar from '../components/FilterToolbar';
import { COLLECTIONS, getCollectionById, sortAndFilterProducts } from '../data/collections';
import { useStore } from '../context/StoreContext';

const INITIAL_FILTERS = {
  productType: 'all',
  category: 'all',
  size: 'all',
  color: 'all',
  priceRange: 'all',
  sortBy: 'featured',
};

export default function Collection() {
  const { collectionId } = useParams();
  const collection = getCollectionById(collectionId);
  const { savedIds, toggleSave } = useStore();
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    setFilters(INITIAL_FILTERS);
  }, [collectionId]);

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  const isAdultsCollection = collection.id === 'adults';
  const rawSections = isAdultsCollection
    ? [getCollectionById('embroidered-shirts'), getCollectionById('china-collar')].filter(Boolean)
    : [collection];

  const availableColors = useMemo(
    () => Array.from(new Set(collection.products.map((p) => p.color).filter(Boolean))),
    [collection]
  );

  const displaySections = useMemo(
    () =>
      rawSections
        .map((group) => ({
          ...group,
          products: sortAndFilterProducts(group.products, filters),
        }))
        .filter((group) => group.products.length > 0 || !isAdultsCollection),
    [rawSections, filters, isAdultsCollection]
  );

  const visibleCount = displaySections.reduce((sum, g) => sum + g.products.length, 0);
  const updateFilters = (patch) => setFilters((prev) => ({ ...prev, ...patch }));
  const clearFilters = () => setFilters(INITIAL_FILTERS);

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
        <p className="eyebrow">{visibleCount} Styles</p>
        <h1>{collection.title}</h1>
        <nav aria-label="Collections" className="bp-collection-tabs">
          <Link
            className={`bp-collection-tab${isAdultsCollection ? ' is-active' : ''}`}
            to="/collections/adults"
          >
            All Adult Products
          </Link>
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

        <FilterToolbar
          availableColors={availableColors}
          categoryOptions={[
            { value: 'all', label: 'All Adult Categories' },
            { value: 'embroidered-shirts', label: 'Embroidered Shirts' },
            { value: 'china-collar', label: 'China Collar' },
          ]}
          contextType={collection.id === 'kids' ? 'kids' : 'adults'}
          filters={filters}
          onChange={updateFilters}
          onClear={clearFilters}
          showCategory={isAdultsCollection}
          showProductType={collection.id === 'kids'}
          totalCount={visibleCount}
        />
      </section>

      <section aria-label={collection.shortTitle} className="collection-section section">
        {visibleCount === 0 ? (
          <div className="collection-empty">
            <h2>No styles match these filters</h2>
            <p className="small-copy">Try clearing one or more filters to view all products.</p>
            <button className="button" onClick={clearFilters} type="button">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={isAdultsCollection ? 'bp-adult-categories' : undefined}>
            {displaySections.map((group) => (
              <div key={group.id}>
                {isAdultsCollection && (
                  <div className="bp-adult-cat-bar">
                    <div>
                      <h2 className="bp-adult-cat-title">{group.shortTitle}</h2>
                      <p className="bp-adult-cat-sub">{group.products.length} Styles</p>
                    </div>
                    <Link to={group.path} className="bp-adult-view-all">
                      View All {group.shortTitle} →
                    </Link>
                  </div>
                )}
                <div className="bp-product-grid">
                  {group.products.map((product) => {
                    const isSaved = savedIds.includes(product.id);
                    const productUrl = `/collections/${product.collectionId || group.id}/${product.slug}`;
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
                              isSaved
                                ? `Remove ${product.name} from wishlist`
                                : `Save ${product.name}`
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
                            <p className="bp-product-sub">{group.shortTitle}</p>
                          </div>
                          <span className="bp-pdp-related-price">{product.price}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
