
"use client";

import { useEffect, useRef } from "react";
import "./RecommendationsSection.css";

/* ========================================
   RECOMMENDATION DATA
   Replace these sample reviews later
======================================== */

type Review = {
  name: string;
  title: string;
  photo: string;
  quote: string;
};

const reviews: Review[] = [
  {
    name: "Name 01",
    title: "Project Supervisor",
    photo: "",
    quote:
      "A dependable and thoughtful project planner.",
  },
  {
    name: "Name 02",
    title: "Team Leader",
    photo: "",
    quote:
      "She turns ideas into actionable plans.",
  },
  {
    name: "Name 03",
    title: "Programme Manager",
    photo: "",
    quote:
      "Working with her has been a rewarding experience.",
  },
  {
    name: "Name 04",
    title: "Professional Mentor",
    photo: "",
    quote:
      "Curious, proactive, and always willing to learn.",
  },
  {
    name: "Name 05",
    title: "Business Partner",
    photo: "",
    quote:
      "She brings a fresh perspective to problem-solving.",
  },
  {
    name: "Name 06",
    title: "Project Collaborator",
    photo: "",
    quote:
      "A great communicator and supportive teammate.",
  },
  {
    name: "Name 07",
    title: "Academic Mentor",
    photo: "",
    quote:
      "A thoughtful learner with an analytical mindset.",
  },
  {
    name: "Name 08",
    title: "Former Colleague",
    photo: "",
    quote:
      "Someone you can always count on.",
  },
];

/* ========================================
   BACKGROUND ICONS
======================================== */

function MessageIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H9l-5 3 1.4-6A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8 10h9M8 14h6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3H9L11 8 8 10Q10 15 14 16L17 13 21 15V19Q21 22 17 21 4 18 3 7 3 3 6 3Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="4"
      />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function TypingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-3a8 8 0 0 1 16 0v3Z" />
    </svg>
  );
}

/* ========================================
   REVIEW CARD
======================================== */

function ReviewCard({
  review,
  blue = false,
}: {
  review: Review;
  blue?: boolean;
}) {
  return (
    <article
      className={
        blue
          ? "nr-card nr-card-blue"
          : "nr-card nr-card-white"
      }
    >
      <div className="nr-profile">

        {/* PROFILE PHOTO */}

        <div className="nr-avatar">
          {review.photo ? (
            <img
              src={review.photo}
              alt={review.name}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <ProfileIcon />
          )}
        </div>

        {/* NAME AND PROFESSIONAL TITLE */}

        <div className="nr-identity">
          <h3 className="nr-name">
            {review.name}
          </h3>

          <p className="nr-title">
            {review.title}
          </p>
        </div>
      </div>

      {/* RECOMMENDATION TEXT */}

      <p className="nr-quote">
        {review.quote}
      </p>
    </article>
  );
}

/* ========================================
   MAIN SECTION
======================================== */

export default function RecommendationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const rowRefs = useRef<
    (HTMLDivElement | null)[]
  >([]);

  /* Automatically group reviews into pairs */

  const reviewPairs = Array.from(
    {
      length: Math.ceil(reviews.length / 2),
    },
    (_, index) =>
      reviews.slice(index * 2, index * 2 + 2)
  );

  /* ======================================
     APPLE MUSIC INSPIRED SCROLL EFFECT
  ====================================== */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frame = 0;

    function clamp(value: number) {
      return Math.max(0, Math.min(1, value));
    }

    function updateFocus() {
      frame = 0;

      const viewportHeight =
        window.innerHeight;

      /* Focus area in the middle of the screen */

      const focusCenter =
        viewportHeight * 0.52;

      const clearZone =
        viewportHeight * 0.13;

      const fadeZone =
        viewportHeight * 0.42;

      const atPageBottom =
        window.scrollY + viewportHeight >=
        document.documentElement.scrollHeight - 5;

      /* Each pair responds to its scroll position */

      rowRefs.current.forEach((row) => {
        if (!row) return;

        if (
          motionPreference.matches ||
          atPageBottom
        ) {
          row.style.setProperty(
            "--nr-opacity",
            "1"
          );

          row.style.setProperty(
            "--nr-blur",
            "0px"
          );

          return;
        }

        const rect =
          row.getBoundingClientRect();

        const rowCenter =
          rect.top + rect.height / 2;

        const distance =
          Math.abs(rowCenter - focusCenter);

        const progress = clamp(
          (distance - clearZone) /
            (fadeZone - clearZone)
        );

        const eased =
          progress *
          progress *
          (3 - 2 * progress);

        /* Only opacity and blur change */

        const opacity =
          1 - eased * 0.68;

        const blur =
          eased * 4;

        row.style.setProperty(
          "--nr-opacity",
          opacity.toFixed(3)
        );

        row.style.setProperty(
          "--nr-blur",
          `${blur.toFixed(2)}px`
        );
      });
    }

    function requestUpdate() {
      if (frame) return;

      frame = window.requestAnimationFrame(
        updateFocus
      );
    }

    window.addEventListener(
      "scroll",
      requestUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestUpdate
    );

    motionPreference.addEventListener(
      "change",
      requestUpdate
    );

    const resizeObserver =
      new ResizeObserver(requestUpdate);

    resizeObserver.observe(section);

    updateFocus();

    return () => {
      window.cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        requestUpdate
      );

      window.removeEventListener(
        "resize",
        requestUpdate
      );

      motionPreference.removeEventListener(
        "change",
        requestUpdate
      );

      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="recommendations"
      ref={sectionRef}
      className="naw-recommendations-section nr-section"
      aria-labelledby="nr-heading"
    >

      {/* ==================================
          DECORATIVE BACKGROUND
      ================================== */}

      <div
        className="nr-background"
        aria-hidden="true"
      >
        {/* Blurred color lights */}

        <div className="nr-glow nr-glow-one" />
        <div className="nr-glow nr-glow-two" />
        <div className="nr-glow nr-glow-three" />
        <div className="nr-glow nr-glow-white" />

        {/* Thin circular lines */}

        <div className="nr-ring nr-ring-one" />
        <div className="nr-ring nr-ring-two" />
        <div className="nr-ring nr-ring-three" />

        {/* Glass communication icons */}

        <div className="nr-glass nr-glass-message">
          <MessageIcon />
        </div>

        <div className="nr-glass nr-glass-phone">
          <PhoneIcon />
        </div>

        <div className="nr-glass nr-glass-mail">
          <MailIcon />
        </div>

        <div className="nr-glass nr-glass-typing">
          <TypingIcon />
        </div>

        {/* Decorative glass circles */}

        <div className="nr-orb nr-orb-one" />
        <div className="nr-orb nr-orb-two" />
        <div className="nr-orb nr-orb-three" />
        <div className="nr-orb nr-orb-four" />
        <div className="nr-orb nr-orb-five" />
        <div className="nr-orb nr-orb-six" />
      </div>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <div className="nr-content">

        <h2
          id="nr-heading"
          className="nr-heading"
        >
          What they say about

          <span>
            working with Nawrah?
          </span>
        </h2>

        {/* Temporary label for dummy content */}


        {/* Eight reviews in four rows */}

        <div className="nr-reviews">
          {reviewPairs.map((pair, index) => (
            <div
              key={index}
              className="nr-row"
              ref={(element) => {
                rowRefs.current[index] =
                  element;
              }}
            >
              {pair.map(
                (review, cardIndex) => (
                  <ReviewCard
                    key={review.name}
                    review={review}
                    blue={cardIndex === 1}
                  />
                )
              )}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
