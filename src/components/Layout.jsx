import { useEffect } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ isHome = false, title, description, children }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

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
