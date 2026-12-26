import Layout from '../components/Layout';

export default function Terms() {
  return (
    <Layout
      title="Terms & Conditions | Brown Panda"
      description="Terms of use, INR pricing, offers, and store policies for Brown Panda India."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">LEGAL</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="bp-info-lead">
            Please review the terms governing shopping, pricing in INR (₹), and promotional offers
            on Brown Panda.
          </p>
          <div className="bp-info-section">
            <h2>Pricing &amp; Promotions</h2>
            <p>
              All prices displayed on Brown Panda are listed in Indian Rupees (INR ₹) and include
              applicable taxes unless noted otherwise. Promotional codes such as{' '}
              <strong>BUMPER10</strong> apply subject to minimum order terms.
            </p>
          </div>
          <div className="bp-info-section">
            <h2>Orders &amp; Content</h2>
            <p>
              Product colours and textures are photographed to represent our garments accurately;
              minor tonal variation may occur across screens. All Brown Panda brand assets remain
              the property of Brown Panda.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
