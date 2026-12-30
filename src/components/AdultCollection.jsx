import { Link } from 'react-router-dom';
import { getCollectionById } from '../data/collections';

export default function AdultCollection() {
  const embroideredCol = getCollectionById('embroidered-shirts');
  const chinaCollarCol = getCollectionById('china-collar');

  const categories = [
    {
      id: 'embroidered-shirts',
      title: 'Embroidered Shirts',
      meta: `${embroideredCol?.products.length || 14} Styles`,
      to: '/collections/embroidered-shirts',
    },
    {
      id: 'china-collar',
      title: 'China Collar',
      meta: `${chinaCollarCol?.products.length || 4} Styles`,
      to: '/collections/china-collar',
    },
  ];

  return (
    <section
      aria-labelledby="adult-collection-title"
      className="bp-ed-adult"
      id="adult-collection"
    >
      <div className="bp-ed-adult-grid">
        <div className="bp-ed-adult-media">
          <img
            alt="Three models wearing Brown Panda adult embroidered shirts and China Collar shirt in a sunlit courtyard"
            decoding="async"
            loading="lazy"
            src="/images/edit-in-motion.jpg"
          />
        </div>

        <div className="bp-ed-adult-content">
          <p className="eyebrow">ADULT WEAR</p>
          <h2 id="adult-collection-title">THE ADULT COLLECTION</h2>
          <p className="bp-ed-adult-desc">
            Thoughtfully made pieces for everyday living. Explore breathable embroidered cotton
            shirts and structured handloom China collar silhouettes.
          </p>

          <nav aria-label="Adult shirt categories" className="bp-ed-adult-selectors">
            {categories.map((cat) => (
              <Link key={cat.id} className="bp-ed-adult-row" to={cat.to}>
                <span className="bp-ed-adult-row-title">{cat.title}</span>
                <span className="bp-ed-adult-row-right">
                  <span className="bp-ed-adult-row-meta">{cat.meta}</span>
                  <span aria-hidden="true" className="bp-ed-adult-arrow">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          <div className="bp-ed-adult-footer">
            <Link className="text-link" to="/collections/adults">
              Explore All Adult Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
