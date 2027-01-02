import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroRail from '../components/HeroRail';
import PlayingCardDeck from '../components/PlayingCardDeck';
import EditorialMosaic from '../components/EditorialMosaic';

export default function Home() {
  return (
    <Layout
      isHome
      title="Brown Panda | Men’s & Kids’ Everyday Fashion"
      description="Brown Panda brings together effortless everyday fashion, thoughtful styles and comfortable clothing for men and kids."
    >
      {/* 1. Interactive "On The Rail" Hero with dynamic background color transitions */}
      <HeroRail />

      {/* 2. Dark Ticker + Full-Bleed Lifestyle Editorial Banner */}
      <section aria-label="Brown Panda editorial story" className="vy-lifestyle-section">
        <div aria-hidden="true" className="vy-ticker-bar">
          <div className="vy-ticker-track">
            <span>
              EMBROIDERED SHIRTS &nbsp;★&nbsp; CHINA COLLAR &nbsp;★&nbsp; KIDS COLLECTION
              &nbsp;★&nbsp; PURE COTTON &nbsp;★&nbsp; EVERYDAY EASE &nbsp;★&nbsp;
            </span>
            <span>
              EMBROIDERED SHIRTS &nbsp;★&nbsp; CHINA COLLAR &nbsp;★&nbsp; KIDS COLLECTION
              &nbsp;★&nbsp; PURE COTTON &nbsp;★&nbsp; EVERYDAY EASE &nbsp;★&nbsp;
            </span>
          </div>
        </div>

        <div className="vy-lifestyle-hero">
          <img
            alt="Three Brown Panda models walking in a sunlit courtyard wearing Ivory Bloom, Forest Loom China Collar, and Floral Embroidered shirts"
            decoding="async"
            loading="eager"
            src="/images/edit-in-motion.jpg"
          />
          <div className="vy-lifestyle-overlay">
            <span aria-hidden="true" className="vy-lifestyle-script">
              Brown Panda
            </span>

            <div className="vy-lifestyle-copy">
              <p>
                At <strong>BROWN PANDA</strong>, comfort isn’t an afterthought — it’s a way of
                dressing. Breathable pure cotton, thoughtful embroidery, and relaxed handloom
                silhouettes crafted for men and kids.
              </p>
              <Link className="vy-lifestyle-cta" to="/shop">
                Explore All Styles <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive "Ready-to-wear" Playing-Card Deck */}
      <PlayingCardDeck />

      {/* 4. 3x3 Editorial Mosaic Bento Grid */}
      <EditorialMosaic />

      {/* 5. Giant Script Motto + Outlined Category Marquee */}
      <section aria-label="Brand motto" className="vy-motto-section">
        <p className="vy-eyebrow">OUR MOTTO</p>

        <div aria-hidden="true" className="vy-motto-marquee">
          <div className="vy-motto-track">
            <span>Effortless everyday fashion &nbsp;·&nbsp; Thoughtful styles for men &amp; kids &nbsp;·&nbsp;</span>
            <span>Effortless everyday fashion &nbsp;·&nbsp; Thoughtful styles for men &amp; kids &nbsp;·&nbsp;</span>
          </div>
        </div>

        <div aria-hidden="true" className="vy-outline-marquee">
          <div className="vy-outline-track">
            <span>
              EMBROIDERED SHIRTS &nbsp;★&nbsp; CHINA COLLAR &nbsp;★&nbsp; KIDS WEAR &nbsp;★&nbsp;
              PURE COTTON &nbsp;★&nbsp;
            </span>
            <span>
              EMBROIDERED SHIRTS &nbsp;★&nbsp; CHINA COLLAR &nbsp;★&nbsp; KIDS WEAR &nbsp;★&nbsp;
              PURE COTTON &nbsp;★&nbsp;
            </span>
          </div>
        </div>
      </section>
    </Layout>
  );
}
