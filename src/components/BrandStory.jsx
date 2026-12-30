import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = gsap.context(() => {
      const mastheadItems = section.querySelectorAll('.bp-edit-reveal-text');
      const frames = section.querySelectorAll('.bp-edit-frame');
      const parallaxFrames = section.querySelectorAll('[data-edit-parallax]');

      // Subtle editorial typography reveal
      gsap.from(mastheadItems, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      // Smooth clip-path mask reveal + subtle image scale-down for each photograph
      frames.forEach((frame, idx) => {
        const img = frame.querySelector('img');
        const caption = frame.querySelector('.bp-edit-caption');

        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.01 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            delay: idx * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 84%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        }

        if (caption) {
          gsap.from(caption, {
            y: 12,
            opacity: 0,
            duration: 0.7,
            delay: 0.25,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 82%',
              once: true,
            },
          });
        }
      });

      // Gentle opposing parallax on the overlapping portrait frames (desktop/tablet)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 721px)', () => {
        parallaxFrames.forEach((el) => {
          const speed = Number(el.dataset.editParallax) || 0;
          gsap.fromTo(
            el,
            { y: speed },
            {
              y: -speed,
              ease: 'none',
              scrollTrigger: {
                trigger: section.querySelector('.bp-edit-canvas'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section aria-labelledby="bp-edit-title" className="bp-edit-section" ref={sectionRef}>
      <div className="bp-edit-inner">
        <header className="bp-edit-masthead">
          <div className="bp-edit-headline-col">
            <p className="eyebrow bp-edit-reveal-text">THE BROWN PANDA EDIT</p>
            <h2 className="bp-edit-title bp-edit-reveal-text" id="bp-edit-title">
              Not just what you wear.
              <span>It’s how you show up.</span>
            </h2>
          </div>
          <div className="bp-edit-meta-col bp-edit-reveal-text">
            <p className="bp-edit-issue">CAMPAIGN · EVERYDAY WEAR</p>
            <p className="bp-edit-intro">
              Cut for movement, quiet confidence, and the in-between hours—across menswear and
              kids’ everyday essentials.
            </p>
          </div>
        </header>

        <div className="bp-edit-canvas">
          <figure className="bp-edit-frame bp-edit-frame--hero">
            <div className="bp-edit-media">
              <img
                alt="Three Brown Panda models walking in a sunlit courtyard wearing Ivory Bloom, Forest Loom China Collar, and Floral Embroidered shirts"
                decoding="async"
                height="887"
                loading="eager"
                src="/images/edit-in-motion.jpg"
                width="1774"
              />
            </div>
            <figcaption className="bp-edit-caption">
              <span>01 / IN MOTION</span>
              Relaxed proportions built for unhurried days.
            </figcaption>
          </figure>

          <figure
            className="bp-edit-frame bp-edit-frame--kurta"
            data-edit-parallax="36"
          >
            <div className="bp-edit-media">
              <img
                alt="Model wearing the Indigo Loom China Collar striped shirt from Brown Panda"
                decoding="async"
                height="768"
                loading="eager"
                src={encodeURI('/images/Products/china-collar/Indigo Loom –China Collar/DSC5.png')}
                width="512"
              />
            </div>
            <figcaption className="bp-edit-caption">
              <span>02 / HERITAGE</span>
              Earth-toned linen, tailored lightly.
            </figcaption>
          </figure>

          <figure
            className="bp-edit-frame bp-edit-frame--kids"
            data-edit-parallax="-28"
          >
            <div className="bp-edit-media">
              <img
                alt="Child model wearing the Little Bloom embroidered waistcoat set from Brown Panda Kids"
                decoding="async"
                height="768"
                loading="eager"
                src={encodeURI('/images/Products/kids/Little Bloom – Waistcoat Set/DSC_0772.JPG.jpeg')}
                width="512"
              />
            </div>
            <figcaption className="bp-edit-caption">
              <span>03 / NEXT GEN</span>
              Everyday comfort, scaled down.
            </figcaption>
          </figure>

          <div className="bp-edit-note bp-edit-reveal-text">
            <p className="bp-edit-pullquote">
              Less noise. Better fabric. Silhouettes that hold their own.
            </p>
            <Link className="text-link bp-edit-link" to="/shop">
              Explore the pieces →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
