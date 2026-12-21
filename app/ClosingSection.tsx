
"use client";

import { useEffect, useRef, useState } from "react";
import "./ClosingSection.css";

/* CONTACT LINKS */

const contacts = [
  {
    name: "LinkedIn",
    type: "linkedin",
    href: "https://www.linkedin.com/in/nawrah-qanita",
  },
  {
    name: "Instagram",
    type: "instagram",
    href: "https://www.instagram.com/qanawrah/",
  },
  {
    name: "WhatsApp",
    type: "whatsapp",
    href: "https://wa.me/6282394868172",
  },
  {
    name: "Email",
    type: "email",
    href: "mailto:qanitanawrah@gmail.com",
  },
];

/* APPLICATION ICONS */

function ContactIcon({ type }: { type: string }) {
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="8"
          fill="#0A66C2"
        />

        <circle
          cx="14"
          cy="14"
          r="3.2"
          fill="white"
        />

        <path
          d="M11 20H17V36H11ZM21 20H27V23C30 18 38 19 38 27V36H32V28C32 23 27 23 27 28V36H21Z"
          fill="white"
        />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient
            id="cl-instagram-color"
            x1="0"
            y1="1"
            x2="1"
            y2="0"
          >
            <stop stopColor="#FFCE54" />
            <stop offset=".35" stopColor="#F42C78" />
            <stop offset=".7" stopColor="#AD26D5" />
            <stop offset="1" stopColor="#6636E3" />
          </linearGradient>
        </defs>

        <rect
          x="6"
          y="6"
          width="36"
          height="36"
          rx="10"
          fill="none"
          stroke="url(#cl-instagram-color)"
          strokeWidth="4.5"
        />

        <circle
          cx="24"
          cy="24"
          r="8.5"
          fill="none"
          stroke="url(#cl-instagram-color)"
          strokeWidth="4"
        />

        <circle
          cx="35"
          cy="13"
          r="2.7"
          fill="#A32AD8"
        />
      </svg>
    );
  }

  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M24 4A20 20 0 0 0 7 34L4 44L14 41A20 20 0 1 0 24 4Z"
          fill="#25C460"
        />

        <path
          d="M17 13Q13 13 14 19C15 27 23 35 31 35Q36 35 36 30L29 26L26 30Q20 27 18 21L22 18L19 13Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect
        x="4"
        y="10"
        width="40"
        height="28"
        rx="5"
        fill="none"
        stroke="#1469EC"
        strokeWidth="4"
      />

      <path
        d="M6 13L24 27L42 13"
        fill="none"
        stroke="#1469EC"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* BACKGROUND */

function ClosingBackground() {
  return (
    <div
      className="cl-background"
      aria-hidden="true"
    >
      {/* WHITE CURVED BACKDROP */}

      <svg
        className="cl-beam"
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="cl-beam-white"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              stopColor="#FFFFFF"
              stopOpacity="0"
            />

            <stop
              offset=".28"
              stopColor="#FFFFFF"
              stopOpacity=".35"
            />

            <stop
              offset=".55"
              stopColor="#FFFFFF"
              stopOpacity=".88"
            />

            <stop
              offset=".78"
              stopColor="#FFFFFF"
              stopOpacity="1"
            />

            <stop
              offset="1"
              stopColor="#FFFFFF"
            />
          </linearGradient>
        </defs>

        <path
          d="M430 0C430 190 230 375 -30 500H1230C970 375 770 190 770 0Z"
          fill="url(#cl-beam-white)"
        />
      </svg>

      {/* LEFT BLUE STAR */}

      <svg
        className="cl-star cl-star-left"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient
            id="cl-star-left-color"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#51B8F7" />
            <stop offset="1" stopColor="#0862DF" />
          </linearGradient>
        </defs>

        <path
          d="M50 0Q58 42 100 50Q58 58 50 100Q42 58 0 50Q42 42 50 0Z"
          fill="url(#cl-star-left-color)"
        />
      </svg>

      {/* RIGHT BLUE STAR */}

      <svg
        className="cl-star cl-star-right"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient
            id="cl-star-right-color"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#459EF9" />
            <stop offset="1" stopColor="#0755DE" />
          </linearGradient>
        </defs>

        <path
          d="M50 0Q58 42 100 50Q58 58 50 100Q42 58 0 50Q42 42 50 0Z"
          fill="url(#cl-star-right-color)"
        />
      </svg>

      {/* MATTE GRAIN */}

      <div className="cl-grain" />
    </div>
  );
}

/* PHONE ILLUSTRATION */

function ClosingPhone() {
  return (
    <svg
      className="cl-phone-svg"
      viewBox="0 0 720 180"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="cl-phone-metal"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop stopColor="#D0E1F5" />
          <stop offset=".15" stopColor="#879DB9" />
          <stop offset=".45" stopColor="#B2C8E1" />
          <stop offset="1" stopColor="#657EAA" />
        </linearGradient>

        <linearGradient
          id="cl-phone-screen"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop stopColor="#FCFDFF" />
          <stop offset="1" stopColor="#D9E5FA" />
        </linearGradient>

        <clipPath id="cl-phone-screen-clip">
          <path d="M194 28Q208 15 236 15H484Q512 15 526 28L638 180H82Z" />
        </clipPath>

        <filter id="cl-screen-blur">
          <feGaussianBlur stdDeviation="2.8" />
        </filter>
      </defs>

      {/* METALLIC FRAME */}

      <path
        d="M184 23Q201 3 233 3H487Q519 3 536 23L661 180H59Z"
        fill="url(#cl-phone-metal)"
        stroke="#D5E3F2"
        strokeWidth="2"
      />

      {/* DARK BEZEL */}

      <path
        d="M189 25Q204 9 234 9H486Q516 9 531 25L649 180H71Z"
        fill="#111D2C"
      />

      {/* WHITE SCREEN */}

      <path
        d="M194 28Q208 15 236 15H484Q512 15 526 28L638 180H82Z"
        fill="url(#cl-phone-screen)"
      />

      <g clipPath="url(#cl-phone-screen-clip)">

        {/* DYNAMIC ISLAND ONLY */}

        <rect
          x="309"
          y="23"
          width="102"
          height="15"
          rx="8"
          fill="#172131"
        />

        <circle
          cx="397"
          cy="30.5"
          r="3"
          fill="#29466F"
        />

        {/* BLURRED PHONE INTERFACE */}

        <g filter="url(#cl-screen-blur)">
          <rect
            x="207"
            y="56"
            width="160"
            height="8"
            rx="4"
            fill="#AABAD4"
          />

          <rect
            x="207"
            y="72"
            width="112"
            height="5"
            rx="2.5"
            fill="#C6D2E5"
          />

          <path
            d="M199 91H344Q354 91 354 103V157H154L183 103Q190 91 199 91Z"
            fill="#D5E0F3"
          />

          <path
            d="M382 91H510Q521 91 528 103L565 157H370V103Q370 91 382 91Z"
            fill="#A4B7F7"
          />

          <path
            d="M205 108H319M198 121H290M190 134H312"
            stroke="#ABBBD6"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <path
            d="M391 108H489M390 121H469M390 134H508"
            stroke="#D3DDFC"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

/* MAIN CLOSING SECTION */

export default function ClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [motion, setMotion] = useState<
    "idle" | "waiting" | "entered"
  >("idle");

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    setMotion("waiting");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMotion("entered");
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`cl-section cl-${motion}`}
      aria-labelledby="cl-heading"
    >
      <ClosingBackground />

      <div className="cl-content">
        <h2
          id="cl-heading"
          className="cl-heading"
        >
          <span>
            Let&apos;s collaborate and
          </span>

          <span>
            create impact{" "}
            <strong>together!</strong>
          </span>
        </h2>
      </div>

      <div className="cl-stage">

        {/* SOFT BLUE LIGHT NEAR THE PHONE */}

        <div
          className="cl-phone-light"
          aria-hidden="true"
        />

        {/* FOUR CONTACT APPLICATIONS */}

        <nav
          className="cl-contacts"
          aria-label="Contact Nawrah"
          onFocusCapture={() =>
            setMotion("entered")
          }
        >
          {contacts.map((contact) => (
            <div
              className="cl-app-slot"
              key={contact.type}
            >
              <a
                className="cl-app"
                href={contact.href}
                aria-label={contact.name}
                title={contact.name}
                target={
                  contact.type === "email"
                    ? undefined
                    : "_blank"
                }
                rel={
                  contact.type === "email"
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                <ContactIcon type={contact.type} />
              </a>
            </div>
          ))}
        </nav>

        {/* HALF VISIBLE PHONE */}

        <div className="cl-phone">
          <ClosingPhone />
        </div>
      </div>
    </section>
  );
}
