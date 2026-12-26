import { useState } from 'react';
import { Link } from 'react-router-dom';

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
              height="479"
              src="/images/brown-panda-logo-white.png"
              width="557"
            />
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
            Brown Panda brings together effortless everyday fashion, thoughtful styles and
            comfortable clothing for men and kids.
          </p>
        </div>

        <nav aria-label="Footer explore navigation">
          <h3>EXPLORE</h3>
          <a href="/#featured-title">Shop All</a>
          <a href="/?collection=mens">Men’s Collection</a>
          <a href="/?collection=kids">Kids’ Collection</a>
          <a href="/?collection=kurta">Kurta Sets</a>
          <a href="/#notes-title">New Arrivals</a>
        </nav>

        <div className="footer-help">
          <h3>HERE TO HELP</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/shipping">Shipping &amp; Delivery</Link>
          <Link to="/returns">Returns &amp; Exchanges</Link>
          <Link to="/size-guide">Size Guide</Link>
          <Link to="/faqs">FAQs</Link>
        </div>
      </div>

      <Link aria-label="Brown Panda home" className="footer-wordmark" to="/">
        BROWN PANDA
      </Link>

      <div className="footer-bottom">
        <span>© 2026 Brown Panda. All rights reserved.</span>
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
