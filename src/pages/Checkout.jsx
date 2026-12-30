import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';
import { parseProductPrice } from '../data/collections';

const ORDERS_STORAGE_KEY = 'bp_orders_v1';

function loadRazorpayScript() {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function saveOrderRecord(order) {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const next = Array.isArray(existing) ? [order, ...existing] : [order];
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next.slice(0, 20)));
  } catch {
    // Ignore storage errors
  }
}

export default function Checkout() {
  const navigate = useNavigate();
  const { bagItems, clearBag } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [errors, setErrors] = useState({});
  const [gatewayNotice, setGatewayNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pendingOrderNumberRef = useRef('');

  const subtotal = bagItems.reduce(
    (sum, item) => sum + parseProductPrice(item.price) * (item.quantity || 1),
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!/^[6-9][0-9]{9}$/.test(form.phone.replace(/\s+/g, ''))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.address.trim()) nextErrors.address = 'Complete delivery address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.state.trim()) nextErrors.state = 'State is required.';
    if (!/^[1-9][0-9]{5}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildOrderWhatsAppMessage = (orderRef) =>
    [
      `Hello ${BUSINESS_INFO.brandName} (${BUSINESS_INFO.registeredBusiness}), I would like to confirm my order:`,
      orderRef ? `Reference: ${orderRef}` : null,
      `Name: ${form.name.trim() || 'N/A'}`,
      `Phone: ${form.phone.trim() || 'N/A'}`,
      `Email: ${form.email.trim() || 'N/A'}`,
      `Address: ${form.address.trim() || 'N/A'}, ${form.city.trim()}, ${form.state.trim()} - ${form.pincode.trim()}`,
      `Payment Preference: ${paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Online Payment (UPI / Card / Net Banking)'}`,
      'Items:',
      ...bagItems.map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.size ? ` (Size: ${item.size})` : ''} × ${item.quantity} — ${item.price}`
      ),
      `Subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
      'Shipping: Free',
      `Total: ₹${total.toLocaleString('en-IN')}`,
    ]
      .filter(Boolean)
      .join('\n');

  const finalizeOrder = async (orderData) => {
    let emailSent = false;
    try {
      const emailResp = await fetch('/api/orders/send-confirmation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: orderData }),
      });
      const emailJson = await emailResp.json().catch(() => null);
      emailSent = Boolean(emailResp.ok && emailJson?.sent);
    } catch {
      emailSent = false;
    }

    const finalRecord = { ...orderData, emailSent };
    saveOrderRecord(finalRecord);
    pendingOrderNumberRef.current = '';
    clearBag();
    navigate('/order-confirmation', { state: { order: finalRecord } });
  };

  const handleCheckoutSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setGatewayNotice('');
    if (!validate() || bagItems.length === 0) return;

    if (!pendingOrderNumberRef.current) {
      pendingOrderNumberRef.current = `BP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    }
    const orderNumber = pendingOrderNumberRef.current;

    if (paymentMethod === 'cod') {
      setIsSubmitting(true);
      await finalizeOrder({
        orderNumber,
        createdAt: new Date().toISOString(),
        paymentMethod: 'cod',
        paymentMethodLabel: 'Cash on Delivery (COD)',
        statusLabel: 'COD Order Request — Subject to Business Confirmation',
        verified: false,
        customer: { ...form },
        items: bagItems,
        subtotal,
        shipping,
        total,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const orderResp = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountInRupees: total,
          receipt: orderNumber,
          notes: { customerEmail: form.email.trim(), customerPhone: form.phone.trim() },
        }),
      });

      const orderJson = await orderResp.json().catch(() => null);
      if (!orderResp.ok || !orderJson?.orderId) {
        setGatewayNotice(
          orderJson?.message ||
            'Online payment backend (/api/razorpay/create-order) is not active or Razorpay credentials are not configured yet. You can place this order via Cash on Delivery or WhatsApp Order Enquiry below.'
        );
        setIsSubmitting(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setGatewayNotice(
          'Unable to load Razorpay Checkout script. Please check your connection or use WhatsApp Order Enquiry below.'
        );
        setIsSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderJson.keyId,
        amount: orderJson.amount,
        currency: orderJson.currency || 'INR',
        name: BUSINESS_INFO.brandName,
        description: `${BUSINESS_INFO.registeredBusiness} Order ${orderNumber}`,
        order_id: orderJson.orderId,
        prefill: {
          name: form.name.trim(),
          email: form.email.trim(),
          contact: form.phone.trim(),
        },
        theme: { color: '#453027' },
        handler: async (response) => {
          try {
            const verifyResp = await fetch('/api/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            const verifyJson = await verifyResp.json().catch(() => null);
            if (!verifyResp.ok || !verifyJson?.verified) {
              setGatewayNotice(
                verifyJson?.message ||
                  'Payment signature could not be verified on the server. Do not retry blindly—contact support with your payment reference.'
              );
              setIsSubmitting(false);
              return;
            }
            await finalizeOrder({
              orderNumber,
              createdAt: new Date().toISOString(),
              paymentMethod: 'razorpay',
              paymentMethodLabel: 'Online Payment (Razorpay)',
              paymentId: verifyJson.paymentId,
              razorpayOrderId: verifyJson.orderId,
              statusLabel: 'Paid (Verified)',
              verified: true,
              customer: { ...form },
              items: bagItems,
              subtotal,
              shipping,
              total,
            });
          } catch {
            setGatewayNotice('Payment verification request failed. Please contact support.');
            setIsSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setGatewayNotice('Payment window closed before completion. You can retry or choose another option.');
            setIsSubmitting(false);
          },
        },
      });
      rzp.on('payment.failed', (failureResp) => {
        const reason =
          failureResp?.error?.description ||
          'Payment failed. Please try again or use another payment method.';
        setGatewayNotice(reason);
        setIsSubmitting(false);
      });
      rzp.open();
    } catch {
      setGatewayNotice(
        'Online payment server is not reachable in this local static session. Add Razorpay keys to Vercel/server env vars to activate live payments, or complete via COD / WhatsApp Order Enquiry below.'
      );
      setIsSubmitting(false);
    }
  };

  if (bagItems.length === 0) {
    return (
      <Layout title="Checkout | Brown Panda" description="Complete your Brown Panda order.">
        <section className="bag-section section">
          <div className="bag-empty">
            <h1>CHECKOUT</h1>
            <p className="small-copy">Your shopping bag is currently empty.</p>
            <Link className="button" to="/shop">
              Shop Collections
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout title="Checkout | Brown Panda" description="Delivery details and payment for your Brown Panda order.">
      <section aria-label="Checkout" className="bag-section section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SECURE CHECKOUT</p>
            <h1>DELIVERY &amp; PAYMENT</h1>
          </div>
          <Link className="text-link" to="/bag">
            Back to Bag
          </Link>
        </div>

        <div className="bag-layout bp-checkout-layout">
          <form className="bp-form-card" noValidate onSubmit={handleCheckoutSubmit}>
            <h2>1. Delivery Details</h2>
            <div className="bp-form-grid">
              <label className="bp-field">
                <span>Full Name *</span>
                <input
                  autoComplete="name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  type="text"
                  value={form.name}
                />
                {errors.name ? <small className="bp-field-err">{errors.name}</small> : null}
              </label>

              <label className="bp-field">
                <span>Mobile Number (10 digits) *</span>
                <input
                  autoComplete="tel"
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile"
                  type="tel"
                  value={form.phone}
                />
                {errors.phone ? <small className="bp-field-err">{errors.phone}</small> : null}
              </label>

              <label className="bp-field">
                <span>Email Address *</span>
                <input
                  autoComplete="email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  type="email"
                  value={form.email}
                />
                {errors.email ? <small className="bp-field-err">{errors.email}</small> : null}
              </label>

              <label className="bp-field">
                <span>PIN Code (6 digits) *</span>
                <input
                  autoComplete="postal-code"
                  maxLength={6}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  type="text"
                  value={form.pincode}
                />
                {errors.pincode ? <small className="bp-field-err">{errors.pincode}</small> : null}
              </label>
            </div>

            <label className="bp-field bp-field-full">
              <span>Complete Delivery Address *</span>
              <textarea
                autoComplete="street-address"
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                rows={3}
                value={form.address}
              />
              {errors.address ? <small className="bp-field-err">{errors.address}</small> : null}
            </label>

            <div className="bp-form-grid">
              <label className="bp-field">
                <span>City *</span>
                <input
                  autoComplete="address-level2"
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  type="text"
                  value={form.city}
                />
                {errors.city ? <small className="bp-field-err">{errors.city}</small> : null}
              </label>

              <label className="bp-field">
                <span>State *</span>
                <input
                  autoComplete="address-level1"
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  type="text"
                  value={form.state}
                />
                {errors.state ? <small className="bp-field-err">{errors.state}</small> : null}
              </label>
            </div>

            <h2 className="bp-checkout-subhead">2. Payment Method</h2>
            <div className="bp-payment-options" role="radiogroup" aria-label="Payment method">
              <label className={`bp-payment-option${paymentMethod === 'razorpay' ? ' is-selected' : ''}`}>
                <input
                  checked={paymentMethod === 'razorpay'}
                  name="paymentMethod"
                  onChange={() => {
                    setPaymentMethod('razorpay');
                    setGatewayNotice('');
                  }}
                  type="radio"
                  value="razorpay"
                />
                <div>
                  <strong>Online Payment (UPI, Cards, Net Banking)</strong>
                  <span>Processed securely via Razorpay. Raw card details are never stored on our site.</span>
                </div>
              </label>

              <label className={`bp-payment-option${paymentMethod === 'cod' ? ' is-selected' : ''}`}>
                <input
                  checked={paymentMethod === 'cod'}
                  name="paymentMethod"
                  onChange={() => {
                    setPaymentMethod('cod');
                    setGatewayNotice('');
                  }}
                  type="radio"
                  value="cod"
                />
                <div>
                  <strong>Cash on Delivery (COD)</strong>
                  <span>Subject to PIN code serviceability and order confirmation by {BUSINESS_INFO.registeredBusiness}.</span>
                </div>
              </label>
            </div>

            {gatewayNotice ? (
              <div className="bp-gateway-notice" role="alert">
                <p>{gatewayNotice}</p>
              </div>
            ) : null}

            <div className="bp-checkout-actions">
              <button className="button" disabled={isSubmitting} type="submit">
                {isSubmitting
                  ? 'Connecting to Payment Gateway...'
                  : paymentMethod === 'cod'
                    ? `Place COD Order · ₹${total.toLocaleString('en-IN')}`
                    : `Pay Now · ₹${total.toLocaleString('en-IN')}`}
              </button>
              <a
                className="bp-whatsapp-outline-btn"
                href={buildWhatsAppUrl(buildOrderWhatsAppMessage())}
                rel="noreferrer"
                target="_blank"
              >
                Send Order via WhatsApp Enquiry
              </a>
            </div>
          </form>

          <aside aria-label="Order summary" className="bag-summary">
            <h2>Order Summary ({bagItems.length})</h2>
            <ul className="bp-checkout-items">
              {bagItems.map((item) => (
                <li key={item.id} className="bp-checkout-item">
                  <img alt={item.name} src={item.primaryImage} />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.size ? `Size ${item.size} · ` : ''}Qty {item.quantity}
                    </span>
                  </div>
                  <span>{item.price}</span>
                </li>
              ))}
            </ul>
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
                <dd>₹{total.toLocaleString('en-IN')}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
