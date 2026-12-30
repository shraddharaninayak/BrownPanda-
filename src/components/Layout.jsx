import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';

const SITE_ORIGIN = 'https://brownpanda.in';

function upsertMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function Layout({ isHome = false, title, description, image, children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const resolvedTitle = title || 'Brown Panda | Men’s & Kids’ Everyday Fashion';
    const resolvedDesc =
      description ||
      'Brown Panda brings together effortless everyday fashion, thoughtful styles and comfortable clothing for men and kids.';
    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;
    const resolvedImage = image || '/images/hero-slides/ivory-bloom.jpg';

    document.title = resolvedTitle;
    upsertMeta('name', 'description', resolvedDesc);
    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', resolvedDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, image, pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className={isHome ? 'site site-home' : 'site'}>
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </>
  );
}
