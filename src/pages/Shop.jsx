import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import FilterToolbar from '../components/FilterToolbar';
import QuickSizeModal from '../components/QuickSizeModal';
import { ALL_PRODUCTS, sortAndFilterProducts } from '../data/collections';
import { useStore } from '../context/StoreContext';

const INITIAL_FILTERS = {
  productType: 'all',
  category: 'all',
  size: 'all',
  color: 'all',
  priceRange: 'all',
  sortBy: 'featured',
};

export default function Shop() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sizePickerProduct, setSizePickerProduct] = useState(null);
  const { savedIds, toggleSave, addToBag } = useStore();

  const availableColors = useMemo(
    () => Array.from(new Set(ALL_PRODUCTS.map((p) => p.color).filter(Boolean))),
    []
  );

  const filteredProducts = useMemo(
    () => sortAndFilterProducts(ALL_PRODUCTS, filters),
    [filters]
  );

  const updateFilters = (patch) => setFilters((prev) => ({ ...prev, ...patch }));
  const clearFilters = () => setFilters(INITIAL_FILTERS);

  return (
    <Layout
      title="Shop All | Brown Panda"
      description="Explore all Brown Panda collections: men's embroidered shirts, china collar shirts, and kids wear."
    >
      <section className="collection-heading section">
        <nav aria-label="Breadcrumb" className="bp-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>
        <p className="eyebrow">{filteredProducts.length} Styles</p>
        <h1>SHOP ALL</h1>
        <FilterToolbar
          availableColors={availableColors}
          filters={filters}
          onChange={updateFilters}
          onClear={clearFilters}
          totalCount={filteredProducts.length}
        />
      </section>

      <section aria-label="Shop products" className="collection-section section">
        {filteredProducts.length === 0 ? (
          <div className="collection-empty">
            <h2>No styles match these filters</h2>
            <p className="small-copy">Try clearing one or more filters to view all products.</p>
            <button className="button" onClick={clearFilters} type="button">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="bp-product-grid">
            {filteredProducts.map((product) => {
              const isSaved = savedIds.includes(product.id);
              const productUrl = `/collections/${product.collectionId}/${product.slug}`;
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
                        isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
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
                      <p className="bp-product-sub">
                        {product.categoryLabel} ·{' '}
                        <span className="bp-pdp-related-price">{product.price}</span>
                      </p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => setSizePickerProduct(product)}
                      type="button"
                    >
                      Add to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <QuickSizeModal
        onClose={() => setSizePickerProduct(null)}
        onConfirm={(selectedProduct, size) => {
          addToBag(selectedProduct, { size });
          setSizePickerProduct(null);
        }}
        product={sizePickerProduct}
      />
    </Layout>
  );
}
