import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ALL_PRODUCTS, COLLECTIONS } from '../data/collections';
import { useStore } from '../context/StoreContext';

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      className="nav-svg-icon"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="18"
    >
      <line x1="3" x2="21" y1="7" y2="7" />
      <line x1="3" x2="21" y1="12" y2="12" />
      <line x1="3" x2="21" y1="17" y2="17" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="nav-svg-icon"
      fill="none"
      height="17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="17"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" x2="21" y1="16.5" y2="21" />
    </svg>
  );
}

function HeartIcon({ filled = false }) {
  return (
    <svg
      aria-hidden="true"
      className="vy-heart-svg"
      fill={filled ? 'currentColor' : 'none'}
      height="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="14"
    >
      <path d="M12 20.5s-7-4.35-9.2-8.4C1.2 9.15 2.75 5.5 6.4 5.5c2.1 0 3.6 1.15 4.4 2.35.3.45.95.45 1.25 0 .8-1.2 2.3-2.35 4.4-2.35 3.65 0 5.2 3.65 3.6 6.6-2.2 4.05-9.2 8.4-9.2 8.4z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      aria-hidden="true"
      className="nav-svg-icon"
      fill="none"
      height="18"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width="18"
    >
      <path d="M6 8h12l1 12H5L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      width="20"
    >
      <line x1="6" x2="18" y1="6" y2="18" />
      <line x1="18" x2="6" y1="6" y2="18" />
    </svg>
  );
}

export default function Header() {
  const { savedCount, bagCount } = useStore();
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen && !isSearchOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, isSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    }
    setSearchQuery('');
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [searchQuery]);

  const isShopActive = pathname === '/shop';
  const isAdultsActive =
    pathname === '/collections/adults' ||
    pathname === '/collections/embroidered-shirts' ||
    pathname === '/collections/china-collar';
  const isKidsActive = pathname === '/collections/kids';

  return (
    <>
      <header className={`vy-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="vy-header-left">
          <button
            aria-controls="bp-mobile-drawer"
            aria-expanded={isMenuOpen}
            aria-label="Open navigation menu"
            className="vy-icon-btn vy-menu-btn"
            onClick={() => setIsMenuOpen(true)}
            type="button"
          >
            <MenuIcon />
          </button>

          <nav aria-label="Main navigation" className="vy-primary-nav">
            <Link aria-current={isShopActive ? 'page' : undefined} to="/shop">
              Shop
            </Link>
            <Link aria-current={isAdultsActive ? 'page' : undefined} to="/collections/adults">
              Adults
            </Link>
            <Link aria-current={isKidsActive ? 'page' : undefined} to="/collections/kids">
              Kids
            </Link>
          </nav>
        </div>

        <Link aria-label="Brown Panda home" className="vy-logo" to="/">
          <img
            alt="Brown Panda"
            className="vy-logo-img"
            src="/images/brown-panda-logo.png"
          />
        </Link>

        <div className="vy-header-right">
          <button
            aria-label="Search collection"
            className="vy-icon-btn vy-search-btn"
            onClick={() => setIsSearchOpen(true)}
            type="button"
          >
            <SearchIcon />
            <span className="sr-only">Search</span>
          </button>

          <Link
            aria-current={pathname === '/bag' ? 'page' : undefined}
            aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            className="vy-icon-btn vy-bag-btn"
            to="/bag"
          >
            <BagIcon />
            <span className="sr-only">Shopping Bag</span>
            <span className="vy-bag-badge" data-bag-count="">
              {bagCount}
            </span>
          </Link>
        </div>
      </header>

      {isMenuOpen ? (
        <div
          className="bp-drawer-backdrop"
          onClick={() => setIsMenuOpen(false)}
          role="presentation"
        >
          <aside
            aria-label="Site navigation"
            aria-modal="true"
            className="bp-mobile-drawer vy-drawer"
            id="bp-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
          >
            <div className="bp-drawer-header">
              <span className="vy-eyebrow">Brown Panda · Directory</span>
              <button
                aria-label="Close menu"
                className="bp-drawer-close"
                onClick={() => setIsMenuOpen(false)}
                type="button"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Drawer links" className="bp-drawer-nav">
              <Link className="bp-drawer-link bp-drawer-link--primary" to="/shop">
                Shop All Styles
              </Link>
              <div className="bp-drawer-group">
                <p className="bp-drawer-label">Collections</p>
                <Link className="bp-drawer-link" to="/collections/adults">
                  Adults Collection
                </Link>
                {COLLECTIONS.map((col) => (
                  <Link key={col.id} className="bp-drawer-link" to={col.path}>
                    {col.shortTitle}
                  </Link>
                ))}
              </div>

              <div className="bp-drawer-group">
                <p className="bp-drawer-label">Client Care</p>
                <Link className="bp-drawer-link" to="/track-order">
                  Track Order
                </Link>
                <Link className="bp-drawer-link" to="/size-guide">
                  Size Guide
                </Link>
                <Link className="bp-drawer-link" to="/shipping">
                  Shipping &amp; Delivery
                </Link>
                <Link className="bp-drawer-link" to="/contact">
                  Contact Us
                </Link>
              </div>

              <div className="bp-drawer-group bp-drawer-utilities">
                <Link className="bp-drawer-link bp-drawer-utility" to="/wishlist">
                  <span>Wishlist</span>
                  <span className="bp-drawer-badge">{savedCount}</span>
                </Link>
                <Link className="bp-drawer-link bp-drawer-utility" to="/bag">
                  <span>Shopping Bag</span>
                  <span className="bp-drawer-badge">{bagCount}</span>
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      ) : null}

      {isSearchOpen ? (
        <div
          className="bp-search-backdrop"
          onClick={() => setIsSearchOpen(false)}
          role="presentation"
        >
          <div
            aria-label="Search Brown Panda"
            aria-modal="true"
            className="bp-search-modal vy-search-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
          >
            <div className="dialog-top">
              <div>
                <p className="vy-eyebrow">Search Archive</p>
                <h2 className="vy-modal-title">Find your piece</h2>
              </div>
              <button
                aria-label="Close search"
                className="close-dialog"
                onClick={() => setIsSearchOpen(false)}
                type="button"
              >
                <CloseIcon />
              </button>
            </div>

            <form className="search-field" onSubmit={(e) => e.preventDefault()}>
              <label className="sr-only" htmlFor="bp-search-input">
                Search products and collections
              </label>
              <input
                ref={searchInputRef}
                id="bp-search-input"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search embroidered shirts, china collar, kids..."
                type="search"
                value={searchQuery}
              />
            </form>

            {searchQuery.trim() === '' ? (
              <div className="bp-search-suggestions">
                <p className="small-copy">Popular Collections</p>
                <div className="bp-search-chips">
                  <Link className="bp-search-chip" to="/shop">
                    Shop All ({ALL_PRODUCTS.length})
                  </Link>
                  {COLLECTIONS.map((col) => (
                    <Link key={col.id} className="bp-search-chip" to={col.path}>
                      {col.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="bp-search-empty">
                <p>No styles matched “{searchQuery.trim()}”.</p>
                <Link className="text-link" to="/shop">
                  Browse all styles
                </Link>
              </div>
            ) : (
              <ul className="bp-search-results">
                {searchResults.map((product) => (
                  <li key={product.id}>
                    <Link
                      className="bp-search-result-item"
                      to={`/collections/${product.collectionId}/${product.slug}`}
                    >
                      <img alt={product.name} src={product.primaryImage} />
                      <div>
                        <strong>{product.name}</strong>
                        <span>{product.categoryLabel}</span>
                      </div>
                      <span className="bp-search-price">{product.price}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
