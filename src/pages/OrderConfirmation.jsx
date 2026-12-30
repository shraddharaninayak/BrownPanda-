import { Link, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';

const ORDERS_STORAGE_KEY = 'bp_orders_v1';

function getLatestSavedOrder() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const orders = raw ? JSON.parse(raw) : [];
    return Array.isArray(orders) && orders.length > 0 ? orders[0] : null;
  } catch {
    return null;
  }
}

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order || getLatestSavedOrder();

  if (!order) {
    return (
      <Layout title="Order Confirmation | Brown Panda" description="Your Brown Panda order summary.">
        <section className="bp-info-main">
          <div className="bp-info-wrap">
            <h1>No Recent Order Found</h1>
            <p className="bp-info-lead">
              Browse our collections or check your order status using your order number.
            </p>
            <div className="bp-track-actions">
              <Link className="button" to="/shop">
                Continue Shopping
              </Link>
              <Link className="text-link" to="/track-order">
                Track Order
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  const whatsappConfirmMsg = [
    `Hello ${BUSINESS_INFO.brandName} team, I just submitted Order ${order.orderNumber}:`,
    `Status: ${order.statusLabel}`,
    `Total: ₹${Number(order.total || 0).toLocaleString('en-IN')}`,
    `Delivery: ${order.customer?.address}, ${order.customer?.city} - ${order.customer?.pincode}`,
  ].join('\n');

  return (
    <Layout
      title={`Order ${order.orderNumber} | Brown Panda`}
      description="Brown Panda order confirmation and itemised summary."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">ORDER CONFIRMATION</p>
          <h1>Order {order.orderNumber}</h1>
          <p className="bp-info-lead">
            Status: <strong>{order.statusLabel}</strong> · {order.paymentMethodLabel}
            {order.paymentId ? ` · Payment ID: ${order.paymentId}` : ''}
          </p>
          <p className="small-copy" style={{ marginBottom: '1.25rem' }}>
            {order.emailSent
              ? `Order confirmation email sent to ${order.customer?.email}.`
              : `Please save your order number (${order.orderNumber}). Automated confirmation email was not sent in this session; you can share your order summary via WhatsApp below.`}
          </p>

          <div className="bp-info-grid">
            <div className="bp-info-card">
              <h2>Delivery Details</h2>
              <p>
                <strong>{order.customer?.name}</strong>
                <br />
                {order.customer?.address}
                <br />
                {order.customer?.city}, {order.customer?.state} – {order.customer?.pincode}
                <br />
                Phone: {order.customer?.phone}
                <br />
                Email: {order.customer?.email}
              </p>
            </div>

            <div className="bp-info-card">
              <h2>Order Summary</h2>
              <ul className="bp-pdp-highlights">
                {(order.items || []).map((item) => (
                  <li key={item.id}>
                    {item.name}
                    {item.size ? ` (${item.size})` : ''} × {item.quantity} — {item.price}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: '0.75rem' }}>
                <strong>Subtotal:</strong> ₹{Number(order.subtotal || 0).toLocaleString('en-IN')}
                <br />
                <strong>Shipping:</strong> Free
                <br />
                <strong>Total:</strong> ₹{Number(order.total || 0).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="bp-track-actions" style={{ marginTop: '1.5rem' }}>
            <a
              className="button"
              href={buildWhatsAppUrl(whatsappConfirmMsg)}
              rel="noreferrer"
              target="_blank"
            >
              Share Order on WhatsApp
            </a>
            <Link className="text-link" to="/track-order">
              Track Order Status
            </Link>
            <Link className="text-link" to="/shop">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
