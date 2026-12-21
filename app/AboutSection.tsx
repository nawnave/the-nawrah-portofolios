
"use client";

import { useEffect, useRef, useState, } from "react";
import Image from "next/image";
import "./AboutSection.css";

const FULL_NAME = "Nawrah Qanita (Naw/Eva)";

/* KEYBOARD LETTERS */

const letterRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["⇧", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
  ["123", "◎", "space", "Done"],
];

/* KEYBOARD SYMBOLS */

const symbolRows = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["-", "/", ":", ";", "(", ")", "$", "&", "@"],
  ["#+=", ".", ",", "?", "!", "⌫"],
  ["ABC", "◎", "space", "Done"],
];

const languages = [
  {
    id: "english",
    label: "English (Fluent)",
    speed: 4.4,
    delay: -1.2,
    wind: 2.2,
  },
  {
    id: "indonesia",
    label: "Indonesian (Native)",
    speed: 5.1,
    delay: -0.3,
    wind: 2.6,
  },
  {
    id: "french",
    label: "French (Beginner)",
    speed: 4.7,
    delay: -2.6,
    wind: 2.8,
  },
];

const clamp = (n: number) =>
  Math.max(0, Math.min(1, n));

function phase(
  progress: number,
  start: number,
  end: number
) {
  const t = clamp(
    (progress - start) / (end - start)
  );

  return t * t * (3 - 2 * t);
}

/* ========================================
   FLAGS WITH CONTINUOUS FABRIC MOVEMENT
======================================== */



function LanguageFlag({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 76 48"
      className="np-flag"
      aria-hidden="true"
    >
      {/* INDONESIAN FLAG */}

      {id === "indonesia" && (
        <>
          <rect
            width="76"
            height="24"
            fill="#ed1c24"
          />

          <rect
            y="24"
            width="76"
            height="24"
            fill="#ffffff"
          />
        </>
      )}

      {/* FRENCH FLAG */}

      {id === "french" && (
        <>
          <rect
            width={76 / 3}
            height="48"
            fill="#002395"
          />

          <rect
            x={76 / 3}
            width={76 / 3}
            height="48"
            fill="#ffffff"
          />

          <rect
            x={152 / 3}
            width={76 / 3}
            height="48"
            fill="#ed2939"
          />
        </>
      )}

      {/* ENGLISH — US FLAG */}

      {id === "english" && (
        <>
          <rect
            width="76"
            height="48"
            fill="#ffffff"
          />

          {/* Red stripes */}

          {Array.from(
            { length: 7 },
            (_, i) => (
              <rect
                key={i}
                y={i * (96 / 13)}
                width="76"
                height={48 / 13}
                fill="#bf0a30"
              />
            )
          )}

          {/* Blue canton */}

          <rect
            width="30.4"
            height={336 / 13}
            fill="#002868"
          />

          {/* 50 stars */}

          {Array.from(
            { length: 9 },
            (_, row) =>
              Array.from(
                {
                  length:
                    row % 2 === 0 ? 6 : 5,
                },
                (_, col) => (
                  <text
                    key={`${row}-${col}`}
                    x={
                      (col + 1 +
                        (row % 2) * 0.5) *
                      (30.4 / 7)
                    }
                    y={2.6 + row * 2.58}
                    fontSize="2.9"
                    fill="white"
                    textAnchor="middle"
                  >
                    ★
                  </text>
                )
              )
          )}
        </>
      )}
    </svg>
  );
}

/* ========================================
   ABOUT ME SECTION
======================================== */

export default function AboutSection() {
  const keyboardRef =
    useRef<HTMLDivElement>(null);

  const infoRef =
    useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);

  const [infoProgress, setInfoProgress] =
    useState(0);

  const [photoFailed, setPhotoFailed] =
    useState(false);

  /* ========================================
     REVERSIBLE SCROLL ANIMATION
  ======================================== */

  useEffect(() => {
    let frame = 0;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      frame = 0;

      const keyboard = keyboardRef.current;
      const info = infoRef.current;

      if (!keyboard || !info) return;

      if (motion.matches) {
        setProgress(1);
        setInfoProgress(1);
        return;
      }

      const vh = window.innerHeight;

      const keyboardRect =
        keyboard.getBoundingClientRect();

      const infoRect =
        info.getBoundingClientRect();

      let next = clamp(
        (vh * 0.93 - keyboardRect.top) /
        (vh * 0.46)
      );

      let nextInfo = clamp(
        (vh * 0.90 - infoRect.top) /
        (vh * 0.65)
      );

      /* Complete animation at page bottom */

      const atBottom =
        window.scrollY + vh >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        if (keyboardRect.top < vh) {
          next = 1;
        }

        if (infoRect.top < vh) {
          nextInfo = 1;
        }
      }

      setProgress(next);
      setInfoProgress(nextInfo);
    };

    const onScroll = () => {
      if (frame) return;

      frame =
        window.requestAnimationFrame(update);
    };

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    window.addEventListener("resize", onScroll);

    motion.addEventListener("change", onScroll);

    update();

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "resize",
        onScroll
      );

      motion.removeEventListener(
        "change",
        onScroll
      );

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  /* ========================================
     TYPING ANIMATION
  ======================================== */

  const typedCount = Math.floor(
    FULL_NAME.length *
      phase(progress, 0.06, 0.68)
  );

  const typedName =
    FULL_NAME.slice(0, typedCount);

  const currentChar =
    FULL_NAME[typedCount - 1] || "";

  const nameCompleted =
    typedCount === FULL_NAME.length;

  const donePressed =
    progress >= 0.68 &&
    progress < 0.76;

  const symbolMode =
    !nameCompleted &&
    currentChar !== "" &&
    "()/".includes(currentChar);

  const keyboardRows =
    symbolMode ? symbolRows : letterRows;

  const activeKey = donePressed
    ? "Done"
    : currentChar === " "
    ? "space"
    : currentChar.toUpperCase();

  /* ========================================
     BACKWARD ROTATION ONLY

     0° = vertical keyboard
     90° = horizontal keyboard

     No falling. No fading.
  ======================================== */

  const keyboardAngle =
    0 * phase(progress, 0.76, 0.95);

  /* RIGHT SIDE ANIMATION */

  const titleIn =
    phase(infoProgress, 0, 0.25);

  const educationIn =
    phase(infoProgress, 0.08, 0.45);

  const paragraphOneIn =
    phase(infoProgress, 0.20, 0.60);

  const paragraphTwoIn =
    phase(infoProgress, 0.40, 0.85);

  const lineIn =
    phase(infoProgress, 0, 0.85);

  return (
    <section
      className="naw-profile-section"
      id="about"
      aria-label="About me"
    >
      <div className="np-layout">

        {/* =================================
            LEFT — PORTRAIT FRAME
        ================================= */}

        <div className="np-frame">

          <div className="np-photo-area">

            {/* ORIGINAL PHOTO */}

            <div className="np-portrait">
              {!photoFailed ? (
                <Image
                  src="/projects/about-nawrah-cutout.png"
                  alt="Nawrah Qanita Irfan"
                  fill
                  sizes="(max-width: 760px) 75vw, 400px"
                  className="np-photo"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="np-photo-fallback">
                  Photo unavailable
                </div>
              )}
            </div>

            {/* CONTINUOUS FLOATING FLAGS */}

            {languages.map((language) => (
              <div
                key={language.id}
                className={
                  `np-language np-${language.id}`
                }
              >
                <div
                  className="np-flag-float"
                  style={{
                    animationDuration:
                      `${language.speed}s`,
                    animationDelay:
                      `${language.delay}s`,
                  }}
                >
                  <span className="np-caption">
                    {language.label}
                  </span>

                  <div
                    className="np-flag-sway"
                    style={{
                      animationDuration:
                        `${language.wind}s`,
                      animationDelay:
                        `${language.delay}s`,
                    }}
                  >
                  <LanguageFlag id={language.id} />
                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* =================================
              NAME — SEPARATE LAYOUT SPACE
          ================================= */}  

<div className="np-name-line">
  <div
    className="np-name np-name-selected"
    aria-label={FULL_NAME}
  >
    <span aria-hidden="true">
      {typedName}
    </span>

    {!nameCompleted && (
      <span
        className="np-caret"
        aria-hidden="true"
      />
    )}

    <span
      className="np-handle np-handle-start"
      aria-hidden="true"
    />

    <span
      className="np-handle np-handle-end"
      aria-hidden="true"
    />
  </div>
</div>


          {/* =================================
              KEYBOARD — FIXED SPACE
          ================================= */}

          <div
            className="np-keyboard-slot"
            ref={keyboardRef}
            aria-hidden="true"
          >
            <div
              className="np-keyboard"
              style={{
                transform:
                  `rotateX(${keyboardAngle}deg)`,
              }}
            >
              {keyboardRows.map(
                (row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="np-keyboard-row"
                  >
                    {row.map((key) => {
                      const special = [
                        "⇧",
                        "⌫",
                        "123",
                        "ABC",
                        "◎",
                        "#+=",
                      ].includes(key);

                      return (
                        <span
                          key={key}
                          className={[
                            "np-key",

                            special
                              ? "np-key-special"
                              : "",

                            key === "space"
                              ? "np-key-space"
                              : "",

                            key === "Done"
                              ? "np-key-done"
                              : "",

                            typedCount > 0 &&
                            progress < 0.76 &&
                            activeKey === key
                              ? "np-key-active"
                              : "",
                          ].join(" ")}
                        >
                          {key}
                        </span>
                      );
                    })}
                  </div>
                )
              )}

              <div className="np-keyboard-home" />
            </div>
          </div>

        </div>

        {/* =================================
            RIGHT — ABOUT ME INFORMATION
        ================================= */}

        <div
          className="np-info"
          ref={infoRef}
        >
          <div
            className="np-line"
            aria-hidden="true"
            style={{
              transform:
                `scaleY(${lineIn})`,
            }}
          />

          {/* TITLE */}

          <h2
            className="np-title"
            style={{
              opacity: titleIn,
              transform: `translateX(${
                (1 - titleIn) * 15
              }px)`,
            }}
          >
            About me
          </h2>

          {/* EDUCATION */}

          <div
            className="np-education"
            style={{
              opacity: educationIn,
              transform: `translateX(${
                (1 - educationIn) * 15
              }px)`,
            }}
          >
            <span
              className="np-point"
              aria-hidden="true"
            />

            <h3>
              Universitas Negeri Makassar
            </h3>

            <p>Accounting</p>

            <p>
              Faculty of Economics and Business
            </p>

            <p className="np-gpa">
              GPA 3.84/4.00
            </p>
          </div>

          {/* PROFESSIONAL SUMMARY */}

          <div className="np-description">
            <span
              className="np-point"
              aria-hidden="true"
              style={{
                opacity: paragraphOneIn,
              }}
            />

            {/* FIRST PARAGRAPH */}

            <p
              style={{
                opacity: paragraphOneIn,

                transform: `translateX(${
                  (1 - paragraphOneIn) * 15
                }px)`,
              }}
            >
              An Accounting undergraduate with{" "}
              <strong>
                over 3 years of experience
              </strong>{" "}
              in strategic planning, program and
              project management, business development,
              and stakeholder engagement across youth
              empowerment and social impact initiatives.
            </p>

            {/* SECOND PARAGRAPH */}

            <p
              style={{
                opacity: paragraphTwoIn,

                transform: `translateX(${
                  (1 - paragraphTwoIn) * 15
                }px)`,
              }}
            >
              With a strong interest in the corporate
              sector, particularly in{" "}
              <strong>
                business analysis, risk management,
                and strategic problem-solving
              </strong>
              {", "}I aim to translate insights into
              actionable strategies, identify growth
              opportunities, and develop solutions that
              generate both business value and
              meaningful social impact.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
