import Layout from '../components/Layout';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy | Brown Panda"
      description="How Brown Panda handles customer data, newsletter preferences, and order privacy."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">LEGAL</p>
          <h1>Privacy Policy</h1>
          <p className="bp-info-lead">
            Brown Panda respects your privacy and keeps your contact and order details secure.
          </p>
          <div className="bp-info-section">
            <h2>Information We Collect</h2>
            <p>
              When you subscribe to our newsletter or request support, we collect only the contact
              details you provide—such as your email address and order inquiries—to deliver updates
              and customer assistance.
            </p>
          </div>
          <div className="bp-info-section">
            <h2>Email Preferences</h2>
            <p>
              You may unsubscribe from promotional emails at any time or contact{' '}
              <strong>support@brownpanda.in</strong> to request deletion of your stored details.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
