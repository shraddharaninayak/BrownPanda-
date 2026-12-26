import Layout from '../components/Layout';

export default function Faqs() {
  return (
    <Layout
      title="FAQs | Brown Panda"
      description="Frequently asked questions about Brown Panda sizing, fabrics, shipping, promo codes, and exchanges."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap bp-faq">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Frequently Asked Questions</h1>
          <p className="bp-info-lead">
            Everything you need to know about Brown Panda fabrics, offers, shipping, and care.
          </p>
          <details open>
            <summary>How do I apply the BUMPER10 promo code?</summary>
            <p>
              Enter code <strong>BUMPER10</strong> in your bag or at checkout to get 10% off up to
              ₹150 on orders with a minimum cart value of ₹1,549.
            </p>
          </details>
          <details>
            <summary>Is shipping free across India?</summary>
            <p>Yes. All Brown Panda orders include complimentary standard shipping across India.</p>
          </details>
          <details>
            <summary>How do I care for printed and linen shirts?</summary>
            <p>
              Machine wash cold on a gentle cycle with mild detergent or dry clean embroidered
              kurtas. Dry in shade and warm iron inside out.
            </p>
          </details>
          <details>
            <summary>Can I exchange a size for my child or myself?</summary>
            <p>
              Yes. Unworn pieces with original tags can be exchanged or returned within 14 days of
              delivery.
            </p>
          </details>
        </div>
      </section>
    </Layout>
  );
}
