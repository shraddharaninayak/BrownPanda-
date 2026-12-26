import Layout from '../components/Layout';

export default function Shipping() {
  return (
    <Layout
      title="Shipping & Delivery | Brown Panda"
      description="Pan-India shipping timelines, free delivery eligibility, and order dispatch details for Brown Panda."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">HERE TO HELP</p>
          <h1>Shipping &amp; Delivery</h1>
          <p className="bp-info-lead">
            Save Min 50% on all orders and enjoy complimentary shipping across India, packed
            thoughtfully from our studio.
          </p>
          <div className="bp-info-grid">
            <div className="bp-info-card">
              <h2>Free Pan-India Shipping</h2>
              <p>
                All Brown Panda orders ship with zero delivery fee across metro cities and
                serviceable pin codes nationwide.
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Dispatch &amp; Transit</h2>
              <p>
                Orders ship within 24–48 hours (Monday–Saturday). Standard delivery takes 2–4
                business days in metros and 4–6 days elsewhere.
              </p>
            </div>
            <div className="bp-info-card">
              <h2>Current Offer</h2>
              <p>
                Get 10% off up to ₹150 using code <strong>BUMPER10</strong> on orders of ₹1,549 and
                above.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
