import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import QuickSizeModal from '../components/QuickSizeModal';
import { ALL_PRODUCTS } from '../data/collections';
import { useStore } from '../context/StoreContext';

export default function Wishlist() {
  const [sizePickerProduct, setSizePickerProduct] = useState(null);
  const { savedIds, toggleSave, addToBag } = useStore();
  const savedProducts = ALL_PRODUCTS.filter((product) => savedIds.includes(product.id));

  return (
    <Layout
      title="Wishlist | Brown Panda"
      description="Your saved Brown Panda styles."
    >
      <section className="collection-heading section">
        <nav aria-label="Breadcrumb" className="bp-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Wishlist</span>
        </nav>
        <p className="eyebrow">
          {savedProducts.length} {savedProducts.length === 1 ? 'Saved Item' : 'Saved Items'}
        </p>
        <h1>WISHLIST</h1>
      </section>

      <section aria-label="Saved items" className="collection-section section">
        {savedProducts.length === 0 ? (
          <div className="collection-empty">
            <h2>Your wishlist is empty</h2>
            <p className="small-copy">
              Save your favourite embroidered shirts, china collar styles, and kids pieces to revisit them anytime.
            </p>
            <Link className="button" to="/shop">
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="bp-product-grid">
            {savedProducts.map((product) => {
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
                      aria-label={`Remove ${product.name} from wishlist`}
                      aria-pressed="true"
                      className="save-button"
                      onClick={() => toggleSave(product.id, product.name)}
                      type="button"
                    >
                      <span aria-hidden="true">♥</span>
                    </button>
                  </div>
                  <div className="bp-product-meta">
                    <div>
                      <Link className="bp-product-title" to={productUrl}>
                        {product.name}
                      </Link>
                      <p className="bp-product-sub">
                        {product.categoryLabel} · <span className="bp-pdp-related-price">{product.price}</span>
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
