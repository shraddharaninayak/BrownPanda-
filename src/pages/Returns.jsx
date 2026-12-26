import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function Returns() {
  return (
    <Layout
      title="Returns & Exchanges | Brown Panda"
      description="14-day hassle-free returns and size exchanges for unworn Brown Panda clothing."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Returns &amp; Exchanges</h1>
          <p className="bp-info-lead">
            Not quite your size? We offer straightforward 14-day returns and complimentary size
            exchanges across India.
          </p>
          <div className="bp-info-section">
            <h2>Eligibility</h2>
            <ul>
              <li>
                Items must be unworn, unwashed, and returned with original Brown Panda tags and
                packaging within 14 days of delivery.
              </li>
              <li>
                Size exchanges are dispatched as soon as your pickup is scanned by our courier
                partner.
              </li>
              <li>
                Refunds for prepaid orders are processed back to the original payment method within
                5–7 business days after quality check.
              </li>
            </ul>
          </div>
          <div className="bp-info-section">
            <h2>Request a Pickup</h2>
            <p>
              Email your order ID to <strong>support@brownpanda.in</strong> or reach out via{' '}
              <Link className="text-link" to="/contact">
                Contact Us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
