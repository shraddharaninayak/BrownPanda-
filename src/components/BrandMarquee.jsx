const MARQUEE_PHRASES = [
  'MADE TO MOVE WITH YOU',
  'A FRESH TAKE ON EVERYDAY STYLE',
  'COMFORT IN EVERY THREAD',
  'THE ART OF DRESSING EASY',
  'LITTLE DETAILS, BIG PERSONALITY',
  'FIND YOUR EVERYDAY FAVOURITE',
];

export default function BrandMarquee() {
  return (
    <div aria-label="Brand highlights" className="bp-marquee" role="region">
      <div className="bp-marquee-track">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1 ? 'true' : undefined}
            className="bp-marquee-group"
          >
            {MARQUEE_PHRASES.map((phrase) => (
              <span key={`${copyIdx}-${phrase}`} className="bp-marquee-item">
                <span className="bp-marquee-text">{phrase}</span>
                <span aria-hidden="true" className="bp-marquee-star">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
