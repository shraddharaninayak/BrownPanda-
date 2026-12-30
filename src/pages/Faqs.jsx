import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function Faqs() {
  return (
    <Layout
      title="FAQs | Brown Panda"
      description="Frequently asked questions about Brown Panda fabrics, sizing, shipping, returns, and orders."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap bp-faq">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Frequently Asked Questions</h1>
          <p className="bp-info-lead">
            Everything you need to know about Brown Panda fabrics, sizing, shipping, and care.
          </p>
          <details open>
            <summary>Is shipping free across India?</summary>
            <p>Yes. All Brown Panda orders include complimentary standard shipping across India.</p>
          </details>
          <details>
            <summary>How do I care for embroidered and handloom cotton shirts?</summary>
            <p>
              Gentle cold wash with mild detergent. Dry in shade and warm iron on reverse around
              embroidery and handloom weaves.
            </p>
          </details>
          <details>
            <summary>Can I return or exchange a size?</summary>
            <p>
              Unworn pieces with original tags are eligible for returns or size exchanges. Please
              review our{' '}
              <Link className="text-link" to="/returns">
                Returns &amp; Exchanges
              </Link>{' '}
              page or contact us for assistance.
            </p>
          </details>
          <details>
            <summary>How can I track my order or reach customer care?</summary>
            <p>
              Visit our{' '}
              <Link className="text-link" to="/track-order">
                Track Order
              </Link>{' '}
              page, email{' '}
              <a className="text-link" href={BUSINESS_INFO.emailHref}>
                {BUSINESS_INFO.email}
              </a>
              , or message us on WhatsApp at{' '}
              <a className="text-link" href={BUSINESS_INFO.whatsappHref} rel="noreferrer" target="_blank">
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
          </details>
        </div>
      </section>
    </Layout>
  );
}
