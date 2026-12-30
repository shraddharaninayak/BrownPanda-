import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';
import { parseProductPrice } from '../data/collections';

export default function Bag() {
  const { bagItems, bagCount, updateBagQuantity, removeFromBag } = useStore();

  const subtotal = bagItems.reduce(
    (sum, item) => sum + parseProductPrice(item.price) * (item.quantity || 1),
    0
  );

  const whatsappSummary = [
    `Hello ${BUSINESS_INFO.brandName} team, I would like to place an order enquiry:`,
    ...bagItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.name}${item.size ? ` (Size: ${item.size})` : ''} × ${item.quantity} — ${item.price}`
    ),
    `Subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
    'Shipping: Free',
    `Total: ₹${subtotal.toLocaleString('en-IN')}`,
  ].join('\n');

  return (
    <Layout
      title="Shopping Bag | Brown Panda"
      description="Review items in your Brown Panda shopping bag."
    >
      <section aria-label="Shopping bag" className="bag-section section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {bagCount} {bagCount === 1 ? 'Item' : 'Items'}
            </p>
            <h1>SHOPPING BAG</h1>
          </div>
          <Link className="text-link" to="/shop">
            Continue shopping
          </Link>
        </div>

        {bagItems.length === 0 ? (
          <div className="bag-empty">
            <h2>Your bag is empty</h2>
            <p className="small-copy">
              Browse our collections to add embroidered shirts, china collar pieces, or kids wear to
              your bag.
            </p>
            <Link className="button" to="/shop">
              Shop Collections
            </Link>
          </div>
        ) : (
          <div className="bag-layout">
            <div>
              {bagItems.map((item) => {
                const productUrl =
                  item.collectionId && item.slug
                    ? `/collections/${item.collectionId}/${item.slug}`
                    : '/shop';
                return (
                  <article key={item.id} className="bag-item">
                    <Link to={productUrl}>
                      <img alt={item.name} src={item.primaryImage} />
                    </Link>
                    <div className="bag-item-info">
                      <div className="bag-item-name">
                        <Link to={productUrl}>{item.name}</Link>
                        <span>{item.price}</span>
                      </div>
                      <p>
                        {item.categoryLabel}
                        {item.size ? ` · Size ${item.size}` : ''}
                      </p>
                      <div className="bag-item-actions">
                        <div aria-label={`Quantity for ${item.name}`} className="quantity-stepper">
                          <button
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateBagQuantity(item.id, -1)}
                            type="button"
                          >
                            −
                          </button>
                          <output>{item.quantity}</output>
                          <button
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateBagQuantity(item.id, 1)}
                            type="button"
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="remove-item"
                          onClick={() => removeFromBag(item.id)}
                          type="button"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside aria-label="Order summary" className="bag-summary">
              <h2>Order Summary</h2>
              <dl>
                <div>
                  <dt>Subtotal</dt>
                  <dd>₹{subtotal.toLocaleString('en-IN')}</dd>
                </div>
                <div>
                  <dt>Shipping</dt>
                  <dd>Free</dd>
                </div>
                <div className="total">
                  <dt>Total</dt>
                  <dd>₹{subtotal.toLocaleString('en-IN')}</dd>
                </div>
              </dl>
              <Link className="button" to="/checkout">
                Proceed to Checkout
              </Link>
              <a
                className="bp-whatsapp-outline-btn"
                href={buildWhatsAppUrl(whatsappSummary)}
                rel="noreferrer"
                target="_blank"
              >
                Order via WhatsApp Enquiry
              </a>
              <p className="small-copy">
                Complimentary pan-India shipping on all orders. See our{' '}
                <Link className="text-link" to="/returns">
                  Returns &amp; Exchanges
                </Link>{' '}
                policy for details.
              </p>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
}
