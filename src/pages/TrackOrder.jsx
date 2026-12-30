import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';

const ORDERS_STORAGE_KEY = 'bp_orders_v1';
const ORDER_NUMBER_REGEX = /^BP-\d{8}-\d{4}$/i;

function findSavedOrder(orderId, contact) {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const orders = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(orders)) return null;
    const cleanId = orderId.trim().toUpperCase();
    const cleanContact = contact.trim().toLowerCase();
    return (
      orders.find((o) => {
        const idMatches = String(o.orderNumber || '').toUpperCase() === cleanId;
        if (!idMatches) return false;
        if (!cleanContact) return true;
        return (
          String(o.customer?.email || '').toLowerCase() === cleanContact ||
          String(o.customer?.phone || '').replace(/\s+/g, '') === cleanContact.replace(/\s+/g, '')
        );
      }) || null
    );
  } catch {
    return null;
  }
}

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState({
    searched: false,
    order: null,
    remoteMessage: '',
    error: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = orderId.trim().toUpperCase();
    if (!trimmed) {
      setResult({
        searched: false,
        order: null,
        remoteMessage: '',
        error: 'Please enter your order number.',
      });
      return;
    }

    if (!ORDER_NUMBER_REGEX.test(trimmed)) {
      setResult({
        searched: false,
        order: null,
        remoteMessage: '',
        error: 'Enter a valid order number format (e.g. BP-20261230-1042).',
      });
      return;
    }

    const localOrder = findSavedOrder(trimmed, contact);
    if (localOrder) {
      setResult({ searched: true, order: localOrder, remoteMessage: '', error: '' });
      return;
    }

    setIsChecking(true);
    let remoteMessage = '';
    try {
      const resp = await fetch(`/api/orders/track?orderNumber=${encodeURIComponent(trimmed)}`);
      const data = await resp.json().catch(() => null);
      if (resp.ok && data?.found && data?.order) {
        setResult({ searched: true, order: data.order, remoteMessage: '', error: '' });
        setIsChecking(false);
        return;
      }
      remoteMessage =
        data?.message ||
        'Live courier tracking backend is not connected yet. Request an update directly from our care team below.';
    } catch {
      remoteMessage =
        'Live courier tracking backend is unavailable in this session. Request an update directly from our care team below.';
    }
    setIsChecking(false);
    setResult({ searched: true, order: null, remoteMessage, error: '' });
  };

  const whatsappTrackHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName} team, I would like a tracking update for Order Number: ${orderId.trim().toUpperCase() || '[Order Number]'}`
  );

  return (
    <Layout
      title="Track Order | Brown Panda"
      description="Check your Brown Panda order status or request a dispatch tracking update."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">ORDER STATUS</p>
          <h1>Track Your Order</h1>
          <p className="bp-info-lead">
            Enter your Brown Panda order number (format: <strong>BP-YYYYMMDD-XXXX</strong>) to check
            your saved order summary on this device, or request a live courier update from{' '}
            {BUSINESS_INFO.registeredBusiness}.
          </p>

          <form className="bp-form-card" noValidate onSubmit={handleSubmit}>
            <div className="bp-form-grid">
              <label className="bp-field">
                <span>Order Number *</span>
                <input
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g. BP-20261230-1042"
                  required
                  type="text"
                  value={orderId}
                />
              </label>
              <label className="bp-field">
                <span>Email or Mobile Number</span>
                <input
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Optional verification"
                  type="text"
                  value={contact}
                />
              </label>
            </div>
            {result.error ? (
              <p className="bp-form-error" role="alert">
                {result.error}
              </p>
            ) : null}
            <button className="button" disabled={isChecking} type="submit">
              {isChecking ? 'Checking...' : 'Check Order Status'}
            </button>
          </form>

          {result.searched && result.order ? (
            <div className="bp-info-card bp-track-result">
              <h2>Order {result.order.orderNumber}</h2>
              <p>
                <strong>Status:</strong> {result.order.statusLabel}
                <br />
                <strong>Payment Method:</strong> {result.order.paymentMethodLabel}
                <br />
                <strong>Total:</strong> ₹{Number(result.order.total || 0).toLocaleString('en-IN')}
                <br />
                <strong>Delivery Address:</strong> {result.order.customer?.address},{' '}
                {result.order.customer?.city} – {result.order.customer?.pincode}
              </p>
              <ul className="bp-pdp-highlights">
                {(result.order.items || []).map((item) => (
                  <li key={item.id}>
                    {item.name} ({item.size || 'Standard'}) × {item.quantity} — {item.price}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {result.searched && !result.order ? (
            <div className="bp-info-card bp-track-result">
              <h2>Tracking Unavailable Automatically</h2>
              <p>
                No local order record matched <strong>{orderId.trim().toUpperCase()}</strong> on this
                browser. {result.remoteMessage}
              </p>
              <div className="bp-track-actions">
                <a
                  className="button"
                  href={whatsappTrackHref}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Request Tracking on WhatsApp
                </a>
                <Link className="text-link" to="/contact">
                  Contact Customer Care
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </Layout>
  );
}
