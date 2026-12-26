import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function Contact() {
  return (
    <Layout
      title="Contact Us | Brown Panda"
      description="Reach Brown Panda customer care for help with sizing, orders, returns, and collections across India."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">CUSTOMER CARE</p>
          <h1>Contact Us</h1>
          <p className="bp-info-lead">
            Questions about fit, an order, or upcoming Men’s and Kids’ drops? Our care team
            responds within 24 hours on business days.
          </p>
          <div className="bp-info-grid">
            <div className="bp-info-card">
              <h2>Customer Support</h2>
              <p>
                Email: support@brownpanda.in
                <br />
                Hours: Monday – Saturday, 10:00 AM – 6:30 PM IST
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Orders &amp; Styling</h2>
              <p>
                WhatsApp Care: +91 98200 41280
                <br />
                Pan-India order tracking and fit assistance for Men’s shirts, Kids’ outfits, and
                Kurta Sets.
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Helpful Links</h2>
              <p>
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
        </div>
      </section>
    </Layout>
  );
}
