import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function Returns() {
  return (
    <Layout
      title="Returns & Exchanges | Brown Panda"
      description="Returns and size exchange eligibility and pickup requests for unworn Brown Panda clothing."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Returns &amp; Exchanges</h1>
          <p className="bp-info-lead">
            Not quite your size? {BUSINESS_INFO.brandName} ({BUSINESS_INFO.registeredBusiness})
            offers straightforward returns and size exchanges across India for unworn garments.
          </p>
          <div className="bp-info-section">
            <h2>Eligibility</h2>
            <ul>
              <li>
                Items must be unworn, unwashed, and returned with original Brown Panda tags and
                packaging within the applicable return window (exact 7-day vs. 14-day window
                pending final confirmation).
              </li>
              <li>
                Size exchanges are processed once the returned garment passes quality inspection.
              </li>
              <li>
                Approved refunds for prepaid orders are issued back to the original payment method.
              </li>
            </ul>
          </div>
          <div className="bp-info-section">
            <h2>Request a Return or Exchange</h2>
            <p>
              Email your order number to{' '}
              <a className="text-link" href={BUSINESS_INFO.emailHref}>
                {BUSINESS_INFO.email}
              </a>
              , message us on{' '}
              <a
                className="text-link"
                href={BUSINESS_INFO.whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp ({BUSINESS_INFO.phoneDisplay})
              </a>
              , or reach out via{' '}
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
