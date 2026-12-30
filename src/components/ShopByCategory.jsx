import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ADULT_CATEGORIES = [
  { label: 'Embroidered Shirts', to: '/collections/embroidered-shirts' },
  { label: 'China Collar', to: '/collections/china-collar' },
];

export default function ShopByCategory() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  return (
    <section
      aria-labelledby="shop-by-category-title"
      className="bp-diag-section"
      id="shop-by-category"
    >
      <div className="bp-diag-inner">
        <header className="bp-diag-header">
          <div aria-hidden="true" className="bp-diag-ornament">
            <span className="bp-diag-line" />
            <span className="bp-diag-eyebrow">SHOP BY</span>
            <span className="bp-diag-line" />
          </div>
          <h2 id="shop-by-category-title">
            <span className="sr-only">SHOP BY </span>Category
          </h2>
        </header>

        <div className="bp-diag-grid">
          {/* 1. ADULTS */}
          <article
            className={`bp-diag-block bp-diag-block--adults${isDropdownOpen ? ' is-open' : ''}`}
          >
            <Link
              aria-label="Explore Adults collection"
              className="bp-diag-media"
              to="/collections/adults"
            >
              <img
                alt="Male model wearing the Brown Panda Rosewood Loom China Collar shirt"
                decoding="async"
                loading="eager"
                src="/images/hero-slides/slide-2-china-collar.jpg"
              />
            </Link>

            <div className="bp-diag-body">
              <h3 className="bp-diag-title">ADULTS</h3>
              <span aria-hidden="true" className="bp-diag-rule" />
              <p className="bp-diag-copy">
                Embroidered shirts and China Collar styles for everyday wear.
              </p>

              <div className="bp-diag-controls">
                <div className="bp-diag-dropdown" ref={dropdownRef}>
                  <button
                    aria-controls="bp-diag-adults-menu"
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="menu"
                    className={`bp-diag-select${isDropdownOpen ? ' is-open' : ''}`}
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    type="button"
                  >
                    <span>Categories</span>
                    <svg
                      aria-hidden="true"
                      className="bp-diag-caret"
                      fill="none"
                      height="14"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.75"
                      viewBox="0 0 24 24"
                      width="14"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {isDropdownOpen ? (
                    <ul
                      aria-label="Adults categories"
                      className="bp-diag-menu"
                      id="bp-diag-adults-menu"
                      role="menu"
                    >
                      {ADULT_CATEGORIES.map((item) => (
                        <li key={item.to} role="none">
                          <Link
                            className="bp-diag-menu-link"
                            onClick={() => setIsDropdownOpen(false)}
                            role="menuitem"
                            to={item.to}
                          >
                            <span>{item.label}</span>
                            <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <Link className="bp-diag-btn bp-diag-btn--solid" to="/collections/adults">
                  <span>Explore Adults</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>

          {/* 2. KIDS */}
          <article className="bp-diag-block bp-diag-block--kids">
            <Link
              aria-label="Explore Kids collection"
              className="bp-diag-media"
              to="/collections/kids"
            >
              <img
                alt="Child model wearing the Brown Panda Little Village kids shirt"
                decoding="async"
                loading="eager"
                src="/images/hero-slides/slide-5-kids-collection.jpg"
              />
            </Link>

            <div className="bp-diag-body">
              <h3 className="bp-diag-title">KIDS</h3>
              <span aria-hidden="true" className="bp-diag-rule" />
              <p className="bp-diag-copy">
                Comfortable, breathable cotton styles made for little adventures.
              </p>

              <div className="bp-diag-controls">
                <Link className="bp-diag-btn bp-diag-btn--outline" to="/collections/kids">
                  <span>Explore Kids</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
