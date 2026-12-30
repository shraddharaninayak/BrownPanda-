import Layout from '../components/Layout';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy | Brown Panda"
      description="How Brown Panda (Kanak Enterprises) handles customer data, order details, and grievance contact."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">LEGAL</p>
          <h1>Privacy Policy</h1>
          <p className="bp-info-lead">
            {BUSINESS_INFO.brandName} ({BUSINESS_INFO.registeredBusiness}) respects your privacy and
            handles your contact and order details responsibly.
          </p>
          <div className="bp-info-section">
            <h2>Information We Collect</h2>
            <p>
              When you place an order, submit an enquiry, or contact customer care, we collect only
              the details you provide—such as your name, email address, phone number, and delivery
              address—to process orders and provide support. Raw payment card details are never
              collected or stored on our servers.
            </p>
          </div>
          <div className="bp-info-section">
            <h2>Grievance &amp; Privacy Contact</h2>
            <p>
              Contact Person: <strong>{BUSINESS_INFO.contactPerson}</strong>
              <br />
              Business: {BUSINESS_INFO.registeredBusiness}, {BUSINESS_INFO.address}
              <br />
              Email:{' '}
              <a className="text-link" href={BUSINESS_INFO.emailHref}>
                {BUSINESS_INFO.email}
              </a>
              <br />
              Phone:{' '}
              <a className="text-link" href={BUSINESS_INFO.phoneHref}>
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
