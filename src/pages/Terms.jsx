import Layout from '../components/Layout';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function Terms() {
  return (
    <Layout
      title="Terms & Conditions | Brown Panda"
      description="Terms of use, INR pricing, orders, and business details for Brown Panda by Kanak Enterprises."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">LEGAL</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="bp-info-lead">
            These terms govern shopping, INR (₹) pricing, and orders placed with{' '}
            {BUSINESS_INFO.brandName}, operated by {BUSINESS_INFO.registeredBusiness}.
          </p>
          <div className="bp-info-section">
            <h2>Business Identity</h2>
            <p>
              Brand: <strong>{BUSINESS_INFO.brandName}</strong>
              <br />
              Registered Business: <strong>{BUSINESS_INFO.registeredBusiness}</strong>
              <br />
              Address: {BUSINESS_INFO.address}
              <br />
              Contact Person: {BUSINESS_INFO.contactPerson}
              <br />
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
              GSTIN: Pending verification against official GST certificate
            </p>
          </div>
          <div className="bp-info-section">
            <h2>Pricing &amp; Orders</h2>
            <p>
              All prices displayed on {BUSINESS_INFO.brandName} are listed in Indian Rupees (INR
              ₹). Online payments are processed securely through our payment gateway partner, and
              Cash on Delivery is subject to order eligibility and serviceability.
            </p>
          </div>
          <div className="bp-info-section">
            <h2>Product Presentation &amp; Intellectual Property</h2>
            <p>
              Product colours and textures are photographed to represent our garments accurately;
              minor tonal variation may occur across screens. All {BUSINESS_INFO.brandName} brand
              assets remain the property of {BUSINESS_INFO.registeredBusiness}.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
