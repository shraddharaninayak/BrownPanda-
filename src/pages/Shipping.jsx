import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function Shipping() {
  return (
    <Layout
      title="Shipping & Delivery | Brown Panda"
      description="Pan-India shipping, order dispatch, and delivery support details for Brown Panda by Kanak Enterprises."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Shipping &amp; Delivery</h1>
          <p className="bp-info-lead">
            Complimentary shipping across India on all Brown Panda orders, packed thoughtfully by{' '}
            {BUSINESS_INFO.registeredBusiness} from Nashik, Maharashtra.
          </p>
          <div className="bp-info-grid">
            <div className="bp-info-card">
              <h2>Pan-India Shipping</h2>
              <p>
                Standard shipping across India is complimentary on all orders. Delivery timelines
                depend on courier serviceability at your PIN code.
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Order Dispatch &amp; Tracking</h2>
              <p>
                Once your order is confirmed, tracking updates are shared via email or WhatsApp. You
                can also check your order status on our{' '}
                <Link className="text-link" to="/track-order">
                  Track Order
                </Link>{' '}
                page.
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Delivery Support</h2>
              <p>
                Email:{' '}
                <a className="text-link" href={BUSINESS_INFO.emailHref}>
                  {BUSINESS_INFO.email}
                </a>
                <br />
                WhatsApp / Phone:{' '}
                <a className="text-link" href={BUSINESS_INFO.phoneHref}>
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
