import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessInfo';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Product / Sizing Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) next.message = 'Please enter your message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `[Brown Panda] ${form.subject} — ${form.name.trim() || 'Customer'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nPhone: ${form.phone.trim() || 'N/A'}\n\n${form.message.trim()}`
  )}`;

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName} team,\nName: ${form.name.trim() || 'Customer'}\nEmail: ${form.email.trim() || 'N/A'}\nSubject: ${form.subject}\n\n${form.message.trim() || 'I have an enquiry.'}`
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;

    setIsSending(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await resp.json().catch(() => null);
      if (resp.ok && data?.sent) {
        setStatus({
          type: 'success',
          message: `Your enquiry has been delivered to ${BUSINESS_INFO.email}.`,
        });
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: 'Product / Sizing Enquiry',
          message: '',
        });
      } else {
        setStatus({
          type: 'fallback',
          message:
            data?.message ||
            `Automated email delivery is not configured on this server yet. Please send your enquiry directly using Email (${BUSINESS_INFO.email}) or WhatsApp below.`,
        });
      }
    } catch {
      setStatus({
        type: 'fallback',
        message: `Automated email delivery is unavailable in this local session. Please send your enquiry directly via Email (${BUSINESS_INFO.email}) or WhatsApp below.`,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Layout
      title="Contact Us | Brown Panda"
      description="Contact Brown Panda (Kanak Enterprises, Nashik) for sizing, orders, returns, and customer care."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">CUSTOMER CARE</p>
          <h1>Contact Us</h1>
          <p className="bp-info-lead">
            Questions about fit, an order, or our Men’s and Kids’ collections? Reach{' '}
            {BUSINESS_INFO.brandName} ({BUSINESS_INFO.registeredBusiness}) directly below.
          </p>

          <div className="bp-info-grid">
            <div className="bp-info-card">
              <h2>Registered Business</h2>
              <p>
                <strong>{BUSINESS_INFO.brandName}</strong> — {BUSINESS_INFO.registeredBusiness}
                <br />
                Contact Person: {BUSINESS_INFO.contactPerson}
                <br />
                {BUSINESS_INFO.address}
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Direct Support</h2>
              <p>
                Email:{' '}
                <a className="text-link" href={BUSINESS_INFO.emailHref}>
                  {BUSINESS_INFO.email}
                </a>
                <br />
                Phone / WhatsApp:{' '}
                <a className="text-link" href={BUSINESS_INFO.phoneHref}>
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <br />
                Instagram:{' '}
                <a
                  className="text-link"
                  href={BUSINESS_INFO.instagramHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  @brownpanda.in
                </a>
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Helpful Links</h2>
              <p>
                <Link className="text-link" to="/track-order">
                  Track Your Order
                </Link>
                <br />
                <Link className="text-link" to="/shipping">
                  Shipping &amp; Delivery
                </Link>
                <br />
                <Link className="text-link" to="/returns">
                  Returns &amp; Exchanges
                </Link>
                <br />
                <Link className="text-link" to="/faqs">
                  FAQs
                </Link>
              </p>
            </div>
          </div>

          <div className="bp-info-section">
            <h2>Send an Enquiry</h2>
            <form className="bp-form-card" noValidate onSubmit={handleSubmit}>
              <div className="bp-form-grid">
                <label className="bp-field">
                  <span>Your Name *</span>
                  <input
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    type="text"
                    value={form.name}
                  />
                  {errors.name ? <small className="bp-field-err">{errors.name}</small> : null}
                </label>

                <label className="bp-field">
                  <span>Email Address *</span>
                  <input
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    type="email"
                    value={form.email}
                  />
                  {errors.email ? <small className="bp-field-err">{errors.email}</small> : null}
                </label>

                <label className="bp-field">
                  <span>Phone / WhatsApp</span>
                  <input
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    type="tel"
                    value={form.phone}
                  />
                </label>

                <label className="bp-field">
                  <span>Topic</span>
                  <select
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    value={form.subject}
                  >
                    <option value="Product / Sizing Enquiry">Product / Sizing Enquiry</option>
                    <option value="Order & Delivery Support">Order &amp; Delivery Support</option>
                    <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </label>
              </div>

              <label className="bp-field bp-field-full">
                <span>Message *</span>
                <textarea
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  value={form.message}
                />
                {errors.message ? <small className="bp-field-err">{errors.message}</small> : null}
              </label>

              {status.message ? (
                <div
                  className={
                    status.type === 'success' ? 'bp-form-success' : 'bp-gateway-notice'
                  }
                  role="status"
                >
                  <p>{status.message}</p>
                  {status.type === 'fallback' ? (
                    <div className="bp-track-actions" style={{ marginTop: '0.75rem' }}>
                      <a className="button" href={mailtoHref}>
                        Send via Email App
                      </a>
                      <a
                        className="bp-whatsapp-outline-btn"
                        href={whatsappHref}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Send via WhatsApp
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <button className="button" disabled={isSending} type="submit">
                {isSending ? 'Sending...' : 'Submit Enquiry'}
              </button>
            </form>
          </div>

          <div className="bp-info-section">
            <h2>About Brown Panda</h2>
            <p>
              {BUSINESS_INFO.brandName} ({BUSINESS_INFO.registeredBusiness}) creates thoughtful
              everyday clothing in breathable pure cotton—from men’s embroidered shirts and
              handloom-inspired China collar styles to playful, comfortable kids’ wear. Based in
              Nashik, Maharashtra, our focus stays simple: good clothes with room to be you.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
