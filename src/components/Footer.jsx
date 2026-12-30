import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/businessInfo';

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="18"
    >
      <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: 'You’re on the list! Watch your inbox for new drops.',
    });
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link aria-label="Brown Panda home" className="footer-logo" to="/">
            <img
              alt="Brown Panda"
              decoding="async"
              height="465"
              src="/images/brown-panda-logo-mark.png"
              width="636"
            />
            <span className="bp-logo-wordmark bp-logo-wordmark--footer">Brown Panda</span>
          </Link>
          <p className="eyebrow">STAY CONNECTED WITH BROWN PANDA</p>
          <h2>
            Good things.
            <br />
            Straight to your inbox.
          </h2>
          <p className="footer-desc">
            Be the first to discover new collections, fresh styles and exclusive offers.
          </p>
          <form className="newsletter" noValidate onSubmit={handleNewsletterSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              autoComplete="email"
              aria-invalid={status.type === 'error' ? 'true' : undefined}
              id="newsletter-email"
              name="email"
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.message) setStatus({ type: '', message: '' });
              }}
              placeholder="Enter your email address"
              required
              type="email"
              value={email}
            />
            <button type="submit">Join the list</button>
            <p
              aria-live="polite"
              className={`form-status${status.type ? ` is-${status.type}` : ''}`}
              role="status"
            >
              {status.message}
            </p>
          </form>
          <p className="footer-brand-copy">
            Brown Panda ({BUSINESS_INFO.registeredBusiness}) brings together effortless everyday
            fashion, thoughtful styles and comfortable clothing for men and kids.
          </p>
          <p className="footer-brand-copy">
            {BUSINESS_INFO.address}
            <br />
            <a className="footer-contact-link" href={BUSINESS_INFO.emailHref}>
              {BUSINESS_INFO.email}
            </a>{' '}
            <span aria-hidden="true">·</span>{' '}
            <a className="footer-contact-link" href={BUSINESS_INFO.phoneHref}>
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>
          <div aria-label="Social media" className="footer-social">
            <a
              aria-label="Follow Brown Panda on Instagram (opens in a new tab)"
              className="footer-social-link"
              href={BUSINESS_INFO.instagramHref}
              rel="noopener noreferrer"
              target="_blank"
              title="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              aria-label="Follow Brown Panda on Facebook (opens in a new tab)"
              className="footer-social-link"
              href={BUSINESS_INFO.facebookHref}
              rel="noopener noreferrer"
              target="_blank"
              title="Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <nav aria-label="Footer explore navigation">
          <h3>EXPLORE</h3>
          <Link to="/shop">Shop All</Link>
          <Link to="/collections/adults">Adults Collection</Link>
          <Link to="/collections/embroidered-shirts">Embroidered Shirts</Link>
          <Link to="/collections/china-collar">China Collar</Link>
          <Link to="/collections/kids">Kids Collection</Link>
        </nav>

        <div className="footer-help">
          <h3>HERE TO HELP</h3>
          <Link to="/track-order">Track Order</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/shipping">Shipping &amp; Delivery</Link>
          <Link to="/returns">Returns &amp; Exchanges</Link>
          <Link to="/size-guide">Size Guide</Link>
          <Link to="/faqs">FAQs</Link>
          <a
            href={BUSINESS_INFO.whatsappHref}
            rel="noopener noreferrer"
            target="_blank"
          >
            WhatsApp Care
          </a>
        </div>
      </div>

      <Link aria-label="Brown Panda home" className="footer-wordmark" to="/">
        BROWN PANDA
      </Link>

      <div className="footer-bottom">
        <span>© 2026 {BUSINESS_INFO.brandName} ({BUSINESS_INFO.registeredBusiness}). All rights reserved.</span>
        <span className="footer-locale">India | INR (₹)</span>
        <div className="footer-legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true">|</span>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
