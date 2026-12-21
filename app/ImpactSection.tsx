
"use client";

import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    value: 95,
    suffix: "+",
    label: ["projects", "executed"],
  },
  {
    value: 4,
    suffix: "+",
    label: ["years of", "experience"],
  },
  {
    value: 98,
    suffix: "%",
    label: ["satisfaction", "rate"],
  },
  {
    value: 40,
    suffix: "+",
    label: ["stakeholders", "collaborated with"],
  },
];

const phrases = [
  "A project executor by experience, a business thinker by nature,",
  " and a problem solver by passion.",
];

const clamp = (value: number) =>
  Math.max(0, Math.min(1, value));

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

export default function ImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);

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

      const section = sectionRef.current;
      const stage = stageRef.current;

      if (!section || !stage) return;

      if (motion.matches) {
        setProgress(1);
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const start = viewportHeight * 0.72;

      const scrollSpace = Math.max(
        0,
        section.offsetHeight - stage.offsetHeight
      );

      const distance =
        start + scrollSpace * 0.65;

      const nextProgress = clamp(
        (start - rect.top) / distance
      );

      setProgress(nextProgress);
    };

    const onScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(update);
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
     LIQUID & CHEMICAL REACTION
  ======================================== */

  const fill = phase(progress, 0.01, 0.77);

  const reaction = Math.sin(Math.PI * fill);

  const barAppearance = phase(
    progress,
    0,
    0.15
  );

  return (
    <section
      ref={sectionRef}
      className="impact-section"
      aria-label="My impact"
    >
      {/* Grain texture */}

      <svg
        className="impact-grain"
        aria-hidden="true"
      >
        <filter id="impact-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".76"
            numOctaves="3"
            stitchTiles="stitch"
          />

          <feColorMatrix
            type="saturate"
            values="0"
          />

          <feComponentTransfer>
            <feFuncR
              type="linear"
              slope="2"
              intercept="-.5"
            />

            <feFuncG
              type="linear"
              slope="2"
              intercept="-.5"
            />

            <feFuncB
              type="linear"
              slope="2"
              intercept="-.5"
            />
          </feComponentTransfer>
        </filter>

        <rect
          width="100%"
          height="100%"
          filter="url(#impact-noise)"
        />
      </svg>

      <div className="impact-haze" />

      <div
        ref={stageRef}
        className="impact-stage"
      >
        <div className="impact-content">

          {/* CHEMICAL PROGRESS BAR */}

          <div
            className="impact-bar-wrap"
            aria-hidden="true"
            style={{
              opacity: barAppearance,
              transform: `translateY(${
                (1 - barAppearance) * 20
              }px)`,
            }}
          >
            <div className="impact-capsule">

              {/* Liquid filling the capsule */}

              <div
                className="impact-liquid"
                style={{
                  width: `${fill * 100}%`,
                }}
              >
                <div className="impact-liquid-shine" />

                <div
                  className="impact-reaction-glow"
                  style={{ opacity: reaction }}
                />

                {/* Bubbles inside the liquid */}

                <span className="impact-bubble bubble-1" />
                <span className="impact-bubble bubble-2" />
                <span className="impact-bubble bubble-3" />
                <span className="impact-bubble bubble-4" />
                <span className="impact-bubble bubble-5" />

              </div>
            </div>

            {/* Glowing chemical reaction point */}

            <div
              className="impact-spark"
              style={{
                left: `${fill * 100}%`,
                opacity: reaction,
              }}
            />

            {/* White dry-ice-inspired vapor */}

            <div
              className="impact-vapor"
              style={{
                left: `${fill * 100}%`,
                opacity: reaction,
              }}
            >
              <span className="impact-wisp wisp-1" />
              <span className="impact-wisp wisp-2" />
              <span className="impact-wisp wisp-3" />
              <span className="impact-wisp wisp-4" />
              <span className="impact-wisp wisp-5" />
            </div>

          </div>

          {/* IMPACT STATISTICS */}

          <div className="impact-metrics">

            {metrics.map((metric, index) => {
              const appearance = phase(
                progress,
                0.14 + index * 0.065,
                0.35 + index * 0.065
              );

              const countProgress = phase(
                progress,
                0.19 + index * 0.065,
                0.65 + index * 0.065
              );

              const number = Math.round(
                metric.value * countProgress
              );

              return (
                <div
                  key={metric.label.join(" ")}
                  className="impact-stat"
                  aria-label={`${metric.value}${metric.suffix} ${metric.label.join(" ")}`}
                  style={{
                    opacity:
                      0.13 + 0.87 * appearance,

                    transform: `translateY(${
                      (1 - appearance) * 18
                    }px)`,
                  }}
                >
                  <div
                    className="impact-number"
                    aria-hidden="true"
                  >
                    {number}
                    {metric.suffix}
                  </div>

                  <div
                    className="impact-label"
                    aria-hidden="true"
                  >
                    {metric.label[0]}
                    <br />
                    {metric.label[1]}
                  </div>
                </div>
              );
            })}

          </div>

          {/* PERSONAL BRANDING STATEMENT */}

          <p className="impact-statement">
            {phrases.map((phrase, index) => {
              const appearance = phase(
                progress,
                0.55 + index * 0.08,
                0.78 + index * 0.08
              );

              return (
                <span
                  key={phrase}
                  style={{
                    opacity: appearance,

                    transform: `translateY(${
                      (1 - appearance) * 14
                    }px)`,
                  }}
                >
                  {phrase}{" "}
                </span>
              );
            })}
          </p>

        </div>
      </div>
    </section>
  );
}
