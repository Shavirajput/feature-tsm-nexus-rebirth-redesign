import React from "react";
import { Link } from "react-router-dom";

const BRAND_LOGOS = [
  {
    id: "ossaryn",
    name: "Ossaryn — Nutrition & Wellness",
    src: "/assets/aistudio/Ossaryn_logo_c9d167fa.png",
    surface: "dark",
  },
  {
    id: "zorvellae",
    name: "Zorvellae — Science-Led Skincare",
    src: "/assets/aistudio/ZORVELLAE_skin_care_logo__1__5d68bf3f.png",
    surface: "light",
  },
  {
    id: "praxoriq",
    name: "Praxoriq — Productivity Technology",
    src: "/assets/aistudio/Praxoriq_logo__69626e87.png",
    surface: "dark",
  },
  {
    id: "kestorae",
    name: "Kestorae — Home & Lifestyle",
    src: "/assets/aistudio/KESTORAE_f8485794.png",
    surface: "light",
  },
  {
    id: "brinovelle",
    name: "Brinovelle — Apparel & Lifestyle",
    src: "/assets/aistudio/BRINOVELLE_83626670.png",
    surface: "dark",
  },
];

const ROW_ONE = BRAND_LOGOS;
const ROW_TWO = [
  BRAND_LOGOS[3],
  BRAND_LOGOS[4],
  BRAND_LOGOS[0],
  BRAND_LOGOS[1],
  BRAND_LOGOS[2],
];

function LogoTile({ brand, decorative = false }) {
  return (
    <div
      className={`rb-logo-tile rb-logo-tile-${brand.surface}`}
      tabIndex={decorative ? undefined : 0}
      aria-label={decorative ? undefined : brand.name}
    >
      <img
        src={brand.src}
        alt={decorative ? "" : brand.name}
        width="2172"
        height="724"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

function LogoMarqueeRow({ items, reverse = false }) {
  const repeatedSet = [...items, ...items];

  return (
    <div className={`rb-marquee-row${reverse ? " rb-marquee-row-secondary" : ""}`}>
      <div
        className={`rb-marquee-track${reverse ? " rb-marquee-track-reverse" : ""}`}
      >
        <div className="rb-marquee-group">
          {repeatedSet.map((brand, idx) => (
            <LogoTile
              key={`${brand.id}-a-${idx}`}
              brand={brand}
              decorative={idx >= items.length}
            />
          ))}
        </div>
        <div className="rb-marquee-group rb-marquee-group-clone" aria-hidden="true">
          {repeatedSet.map((brand, idx) => (
            <LogoTile key={`${brand.id}-b-${idx}`} brand={brand} decorative />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CaseStudiesShowcase() {
  return (
    <section
      id="work"
      className="rb-section rb-logo-showcase"
      data-testid="home-case-studies"
      aria-label="Website and brand logo showcase"
    >
      <div className="rb-wrap">
        <div className="rb-s-head">
          <span className="rb-mono">Selected work · website &amp; brand showcase</span>
          <h2 className="rb-h2">
            Built to diagnose.
            <br />
            Not invented for show.
          </h2>
          <p className="rb-side">
            Websites and digital brands evaluated across positioning, UX, trust, and
            conversion — or inspect our{" "}
            <Link
              to="/case-studies"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              diagnostic walkthroughs
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="rb-marquee-stage">
        <LogoMarqueeRow items={ROW_ONE} />
        <LogoMarqueeRow items={ROW_TWO} reverse />
      </div>
    </section>
  );
}
