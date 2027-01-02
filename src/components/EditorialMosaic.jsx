import { Link } from 'react-router-dom';

const MOSAIC_TILES = [
  {
    type: 'color',
    bg: '#A82920',
    lead: 'MADE FOR',
    italic: 'unhurried days.',
    label: 'EMBROIDERED SHIRTS',
    to: '/collections/embroidered-shirts',
  },
  {
    type: 'photo',
    image: '/images/hero-slides/slide-1-ivory-bloom.jpg',
    alt: 'Model wearing Brown Panda Ivory Bloom embroidered shirt',
    to: '/collections/embroidered-shirts/ivory-bloom',
  },
  {
    type: 'color',
    bg: '#1D3B58',
    lead: 'BREATHABLE',
    italic: 'cotton,',
    tail: 'RELAXED CUT.',
    label: 'ADULTS COLLECTION',
    to: '/collections/adults',
  },
  {
    type: 'photo',
    image: '/images/hero-slides/slide-2-china-collar.jpg',
    alt: 'Model wearing Brown Panda Rosewood Loom China Collar shirt',
    to: '/collections/china-collar',
  },
  {
    type: 'color',
    bg: '#A37E42',
    lead: 'CRAFTED',
    italic: 'with detail,',
    tail: 'MADE TO LAST.',
    label: 'CHINA COLLAR',
    to: '/collections/china-collar',
  },
  {
    type: 'photo',
    image: '/images/hero-slides/slide-5-kids-collection.jpg',
    alt: 'Child model wearing Brown Panda Little Village kids shirt',
    to: '/collections/kids',
  },
  {
    type: 'color',
    bg: '#2E4A3E',
    lead: 'LITTLE STYLES,',
    italic: 'big personalities.',
    label: 'KIDS COLLECTION',
    to: '/collections/kids',
  },
  {
    type: 'photo',
    image: '/images/lookbook-courtyard.jpg',
    alt: 'Brown Panda adults and kids collection in sunlit courtyard',
    to: '/shop',
  },
  {
    type: 'color',
    bg: '#426682',
    lead: 'PURE COTTON.',
    italic: 'Everyday ease.',
    label: 'SHOP ALL STYLES',
    to: '/shop',
  },
];

export default function EditorialMosaic() {
  return (
    <section aria-label="Collections showcase" className="vy-mosaic-section">
      <div className="vy-mosaic-grid">
        {MOSAIC_TILES.map((tile, idx) =>
          tile.type === 'color' ? (
            <Link
              key={idx}
              className="vy-mosaic-tile vy-mosaic-tile--color"
              style={{ backgroundColor: tile.bg }}
              to={tile.to}
            >
              <h3 className="vy-mosaic-headline">
                <span>{tile.lead} </span>
                <em>{tile.italic}</em>
                {tile.tail ? <span> {tile.tail}</span> : null}
              </h3>
              <div className="vy-mosaic-foot">
                <span>{tile.label}</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ) : (
            <Link key={idx} className="vy-mosaic-tile vy-mosaic-tile--photo" to={tile.to}>
              <img alt={tile.alt} decoding="async" loading="lazy" src={tile.image} />
            </Link>
          )
        )}
      </div>
    </section>
  );
}
