import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { savedCount, bagCount } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={isScrolled ? 'header is-scrolled' : 'header'}>
      <nav aria-label="Main navigation" className="primary-nav">
        <a href="/#featured-title">Shop</a>
      </nav>
      <Link aria-label="Brown Panda home" className="logo" to="/">
        <img
          alt="Brown Panda"
          height="465"
          src="/images/brown-panda-logo-mark.png"
          width="636"
        />
      </Link>
      <div className="header-tools">
        <button
          aria-label="Search the collection"
          className="search-trigger"
          data-open-search=""
          type="button"
          aria-disabled="true"
        >
          <span aria-hidden="true" className="search-icon"></span>
          <span>Search</span>
        </button>
        <a className="saved-link" href="/#featured-title">
          Saved <span data-saved-count="">{savedCount}</span>
        </a>
        <a
          aria-label={`Shopping bag, ${bagCount} items`}
          className="bag-link"
          href="/#featured-title"
        >
          <span aria-hidden="true" className="bag-icon"></span>
          <span>Bag</span>
          <span className="bag-count" data-bag-count="">
            {bagCount}
          </span>
        </a>
      </div>
    </header>
  );
}
