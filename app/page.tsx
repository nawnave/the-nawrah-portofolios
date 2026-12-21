
"use client";

import { useState } from "react";
import "./portfolio.css";
import ImpactSection from "./ImpactSection";
  import AboutSection from "./AboutSection";
  import SkillsSection from "./SkillsSection";
  import PortfolioSection from "./PortfolioSection";
  import AchievementsSection from "./AchievementsSection";
  import RecommendationsSection from "./RecommendationsSection";
  import ClosingSection from "./ClosingSection";
const apps = [
  { id: "linkedin", name: "LinkedIn", url: "" },
  { id: "instagram", name: "Instagram", url: "" },
  { id: "cv", name: "CV", url: "" },
  { id: "personal", name: "Personal Portfolio", url: "" },
  { id: "calendar", name: "Google Calendar", url: "" },
  { id: "phone", name: "Phone", url: "" },
];

/* ========================================
   APPLICATION ICONS
======================================== */

function AppIcon({ id }: { id: string }) {
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 48 48" fill="white">
          <circle cx="9" cy="9" r="4.5" />
          <rect x="5" y="18" width="8" height="25" rx="1" />
          <path d="M20 18H28V22Q32 16 38 18Q45 19 45 29V43H37V30Q37 24 33 25Q28 25 28 31V43H20Z" />
        </svg>
      );

    case "instagram":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="white"
          strokeWidth="3.5"
        >
          <rect x="5" y="5" width="38" height="38" rx="11" />
          <circle cx="24" cy="24" r="9" />
          <circle
            cx="35"
            cy="13"
            r="2.5"
            fill="white"
            stroke="none"
          />
        </svg>
      );

    case "cv":
      return (
        <svg viewBox="0 0 48 48">
          <rect
            x="9"
            y="3"
            width="30"
            height="42"
            rx="5"
            fill="white"
          />

          <text
            x="24"
            y="20"
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#3476e5"
          >
            CV
          </text>

          <path
            d="M16 26H32M16 32H32M16 38H27"
            stroke="#3476e5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "personal":
      return (
        <svg viewBox="0 0 48 48">
          <rect
            x="4"
            y="7"
            width="40"
            height="34"
            rx="7"
            fill="white"
          />

          <circle cx="33" cy="16" r="4.5" fill="#ed80da" />

          <path
            d="M8 35L18 23L29 32L34 27L40 35Z"
            fill="#ef58d2"
          />
        </svg>
      );

    case "calendar":
      return (
        <svg viewBox="0 0 48 48">
          <rect
            x="5"
            y="8"
            width="38"
            height="35"
            rx="5"
            fill="white"
          />

          <path
            d="M5 18H43"
            stroke="#f37061"
            strokeWidth="3"
          />

          <path
            d="M15 5V13M33 5V13"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <text
            x="24"
            y="34"
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            fill="#4285f4"
          >
            31
          </text>
        </svg>
      );

    case "phone":
      return (
        <svg viewBox="0 0 48 48">
          <path
            d="M12 5Q8 4 5 11Q1 21 15 35Q30 49 40 42L44 37Q45 34 42 32L33 27Q30 26 27 32Q18 28 15 19Q21 17 20 13L15 6Q14 4 12 5Z"
            fill="white"
          />
        </svg>
      );

    default:
      return null;
  }
}

/* ========================================
   HERO BACKGROUND
   Gradient, skewed grid, grain texture
======================================== */

function HeroBackground() {
  return (
    <>
      <svg
        className="hero-background"
        viewBox="0 0 760 480"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hero-light">
            <stop stopColor="#f9ffd4" stopOpacity=".8" />
            <stop
              offset="1"
              stopColor="#f5ffda"
              stopOpacity="0"
            />
          </radialGradient>

          <linearGradient id="hero-band">
            <stop stopColor="#eaf7ff" stopOpacity=".5" />
            <stop
              offset="1"
              stopColor="#ffffff"
              stopOpacity=".03"
            />
          </linearGradient>
        </defs>

        {/* Large translucent arrow */}

        <path
          d="M0 0H175L187 27L58 58L140 120L98 198H0Z"
          fill="#68b6e8"
          opacity=".38"
        />

        {/* Abstract curved shape */}

        <path
          d="M0 345Q151 310 217 191Q305 45 407 0H0Z"
          fill="url(#hero-band)"
        />

        {/* Soft light reflection */}

        <ellipse
          cx="158"
          cy="82"
          rx="102"
          ry="49"
          fill="url(#hero-light)"
          transform="rotate(22 158 82)"
        />

        <path
          d="M390 -35Q550 56 409 215Q280 333 315 491"
          stroke="white"
          strokeOpacity=".22"
          strokeWidth="3"
          fill="none"
        />

        {/* Skewed background grid */}

        <g
          transform="translate(150 -45) rotate(-22) skewX(-13)"
          stroke="#fff6d5"
          strokeWidth="1.3"
          opacity=".65"
        >
          <path d="M-260 30H760M-260 150H760M-260 270H760M-260 390H760M-260 510H760M0 -100V760M125 -100V760M250 -100V760M375 -100V760M500 -100V760M625 -100V760" />
        </g>
      </svg>

      {/* Grain texture */}

      <svg className="hero-grain" aria-hidden="true">
        <filter
          id="hero-noise"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".72"
            numOctaves="3"
            stitchTiles="stitch"
          />

          <feColorMatrix type="saturate" values="0" />

          <feComponentTransfer>
            <feFuncR
              type="linear"
              slope="1.8"
              intercept="-.4"
            />

            <feFuncG
              type="linear"
              slope="1.8"
              intercept="-.4"
            />

            <feFuncB
              type="linear"
              slope="1.8"
              intercept="-.4"
            />
          </feComponentTransfer>
        </filter>

        <rect
          width="100%"
          height="100%"
          filter="url(#hero-noise)"
        />
      </svg>
    </>
  );
}

/* ========================================
   PORTFOLIO WORDMARK
   Times New Roman Bold Italic
======================================== */

function PortfolioTitle() {
  return (
    <svg
      className="portfolio-wordmark"
      viewBox="0 0 450 305"
      role="img"
      aria-label="Portfolio"
    >
      <defs>
        <linearGradient
          id="portfolio-blue"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#b9e4fa" />
          <stop offset="38%" stopColor="#88caee" />
          <stop offset="100%" stopColor="#49a0d8" />
        </linearGradient>

        <linearGradient
          id="portfolio-glass"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            stopColor="white"
            stopOpacity=".23"
          />

          <stop
            offset=".5"
            stopColor="#d5f3ff"
            stopOpacity=".02"
          />

          <stop
            offset="1"
            stopColor="#9dd9f8"
            stopOpacity=".13"
          />
        </linearGradient>

        <text
          id="portfolio-port"
          x="18"
          y="143"
          fontFamily="Times New Roman, Times, serif"
          fontWeight="bold"
          fontStyle="italic"
          fontSize="141"
          textLength="289"
          lengthAdjust="spacingAndGlyphs"
          transform="rotate(-8 165 100)"
        >
          port
        </text>

        <text
          id="portfolio-folio"
          x="88"
          y="266"
          fontFamily="Times New Roman, Times, serif"
          fontWeight="bold"
          fontStyle="italic"
          fontSize="149"
          textLength="327"
          lengthAdjust="spacingAndGlyphs"
          transform="rotate(3 255 225)"
        >
          folio
        </text>
      </defs>

      {/* Deep 3D shadow */}

      <g
        transform="translate(7 13)"
        fill="#2c739e"
        stroke="#538cb0"
        strokeWidth="16"
        strokeLinejoin="round"
      >
        <use href="#portfolio-port" />
        <use href="#portfolio-folio" />
      </g>

      {/* Extruded letter edges */}

      <g
        transform="translate(3 7)"
        fill="#d1e8f4"
        stroke="#c0ddeb"
        strokeWidth="15"
        strokeLinejoin="round"
      >
        <use href="#portfolio-port" />
        <use href="#portfolio-folio" />
      </g>

      {/* Thick white outline */}

      <g
        fill="white"
        stroke="white"
        strokeWidth="14"
        strokeLinejoin="round"
      >
        <use href="#portfolio-port" />
        <use href="#portfolio-folio" />
      </g>

      {/* Blue gradient letter faces */}

      <use
        href="#portfolio-port"
        fill="url(#portfolio-blue)"
        stroke="none"
      />

      <use
        href="#portfolio-folio"
        fill="url(#portfolio-blue)"
        stroke="none"
      />

      {/* Subtle sealed bubble around final O */}

      <ellipse
        cx="377"
        cy="229"
        rx="54"
        ry="51"
        fill="url(#portfolio-glass)"
        stroke="white"
        strokeOpacity=".36"
        strokeWidth="2"
      />

      {/* Pie chart shadow */}

      <circle
        cx="365"
        cy="108"
        r="55"
        fill="#216ba6"
        opacity=".35"
      />

      {/* Pie chart glass seal */}

      <circle
        cx="361"
        cy="102"
        r="60"
        fill="url(#portfolio-glass)"
        stroke="white"
        strokeOpacity=".55"
        strokeWidth="2.5"
      />

      {/* Pie chart base */}

      <circle
        cx="361"
        cy="102"
        r="50"
        fill="#b5e0f5"
      />

      {/* Animated pie chart */}

      <circle
        className="animated-pie"
        cx="361"
        cy="102"
        r="25"
        fill="none"
        stroke="#329ce7"
        strokeWidth="50"
      />

      <circle
        cx="361"
        cy="102"
        r="50"
        fill="url(#portfolio-glass)"
        stroke="#93c9e7"
        strokeWidth="1.5"
      />

      {/* Glass highlight */}

      <path
        d="M319 81Q331 56 356 51"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".58"
        fill="none"
      />

      {/* Yellow decorative stars */}

      <path
        d="M11 51L16 63L29 68L16 73L11 86L6 73L-6 68L6 63Z"
        fill="#ffe15b"
      />

      <path
        d="M420 160L425 172L437 176L425 181L420 193L415 181L403 176L415 172Z"
        fill="#ffe15b"
      />
    </svg>
  );
}

/* ========================================
   HANGING NAME BADGE
   Gravity, pendulum and 3D flip
======================================== */

function NameBadge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="lanyard-drop">
      <div className="lanyard-rig">

        <button
          type="button"
          className={`name-badge ${
            flipped ? "is-flipped" : ""
          }`}
          onClick={() => setFlipped((current) => !current)}
          aria-label="Flip name badge"
          aria-pressed={flipped}
        >
          <div className="badge-inner">

            {/* FRONT SIDE */}

            <div className="badge-face badge-front">
              <div className="badge-stitch" />
              <div className="badge-slot" />

              <div className="badge-insert">
                <div className="badge-name">
                  Nawrah
                  <br />
                  Qanita
                  <br />
                  Irfan
                </div>
              </div>
            </div>

            {/* BACK SIDE */}

            <div className="badge-face badge-back">
              <div className="badge-stitch" />
              <div className="badge-slot" />

              <div className="badge-insert">
                <div className="badge-statement">
                  A mind for business and empowerment.
                </div>
              </div>
            </div>

          </div>
        </button>

        {/* Connected lanyard hardware */}

        <svg
          className="lanyard-hardware"
          viewBox="0 0 80 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lanyard-fabric">
              <stop stopColor="#3865a8" />

              <stop
                offset=".5"
                stopColor="#8aafea"
              />

              <stop
                offset="1"
                stopColor="#4875b7"
              />
            </linearGradient>

            <linearGradient id="lanyard-metal">
              <stop stopColor="#899da8" />

              <stop
                offset=".35"
                stopColor="#f8ffff"
              />

              <stop
                offset=".58"
                stopColor="#a2b1b9"
              />

              <stop
                offset=".8"
                stopColor="#e9f4f7"
              />

              <stop
                offset="1"
                stopColor="#71838d"
              />
            </linearGradient>

            {/* Fabric woven texture */}

            <pattern
              id="lanyard-weave"
              width="3"
              height="3"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 0L3 3M3 0L0 3"
                stroke="white"
                strokeOpacity=".23"
                strokeWidth=".5"
              />
            </pattern>
          </defs>

          {/* Fabric strap */}

          <path
            d="M9 -100H34L53 57L34 69L22 59Z"
            fill="#4676b7"
          />

          <path
            d="M48 -100H77L57 60Q51 69 33 61Z"
            fill="url(#lanyard-fabric)"
          />

          <path
            d="M48 -100H77L57 60Q51 69 33 61Z"
            fill="url(#lanyard-weave)"
          />

          {/* White stitching */}

          <path
            d="M51 -100L36 58Q43 64 52 59L73 -100"
            stroke="#e2edff"
            strokeWidth="1.6"
            strokeDasharray="4 3"
            fill="none"
          />

          {/* Metal ring */}

          <ellipse
            cx="42"
            cy="69"
            rx="15"
            ry="12"
            fill="none"
            stroke="url(#lanyard-metal)"
            strokeWidth="5"
          />

          {/* Fabric loop */}

          <path
            d="M35 58L35 68Q42 73 49 68L49 58Z"
            fill="url(#lanyard-fabric)"
          />

          {/* Swivel connector */}

          <rect
            x="36"
            y="79"
            width="12"
            height="11"
            rx="4"
            fill="url(#lanyard-metal)"
          />

          {/* Metal clasp */}

          <path
            d="M42 89C32 89 32 100 32 106C32 117 51 117 51 106V98Q50 89 42 89Z"
            fill="none"
            stroke="url(#lanyard-metal)"
            strokeWidth="5"
          />
        </svg>

      </div>
    </div>
  );
}

/* ========================================
   APPLICATION DOCK
   Hover, bounce and application captions
======================================== */

function ApplicationDock() {
  const [active, setActive] = useState("");

  return (
    <nav
      className="application-dock"
      aria-label="Portfolio links"
    >
      {apps.map((app) => (
        <div
          key={app.id}
          className={`dock-item ${
            active === app.id ? "active" : ""
          }`}
          onMouseLeave={() => setActive("")}
        >
          <span className="dock-caption">
            {app.name}
          </span>

          <button
            type="button"
            className={`dock-icon icon-${app.id}`}
            aria-label={app.name}
            onClick={() => {
              if (app.url) {
                window.location.href = app.url;
              } else {
                setActive(
                  active === app.id ? "" : app.id
                );
              }
            }}
          >
            <AppIcon id={app.id} />
          </button>

        </div>
      ))}
    </nav>
  );
}

/* ========================================
   MAIN WEBSITE
======================================== */

export default function Home() {
  return (
    <main className="naw-site">

      {/* PAGE 1 — OPENING PORTFOLIO */}

      <section className="opening-section">

        <div className="sealed-hero">

          <HeroBackground />

          <PortfolioTitle />

          <NameBadge />

          <ApplicationDock />

          {/* Entire opening page glass seal */}

          <div
            className="outer-glass"
            aria-hidden="true"
          />

        </div>

      </section>

      {/* PAGE 2 — CHEMICAL IMPACT */}

      <ImpactSection />

      {/* PAGE 3 — ABOUT ME */}
      
      <AboutSection />
      
      {/* PAGE 3 — HARD & SOFTWARE SKILLS */}
      <SkillsSection />

      {/* PAGE 4 — EXPLORE MY PORTFOLIO */}
      <PortfolioSection />

      {/* PAGE 5 — ACHIEVEMENTS */}
      <AchievementsSection />

      {/* PAGE 6 — RECOMMENDATIONS */}
      <RecommendationsSection />

      {/* PAGE 7 — CLOSING */}
      <ClosingSection />
      
    </main>
  );
}