
import type { ReactNode } from "react";

const software = [
  {
    name: "Word",
    id: "word",
    color: "blue",
  },
  {
    name: "Excel",
    id: "excel",
    color: "green",
  },
  {
    name: "PowerPoint",
    id: "powerpoint",
    color: "orange",
  },
  {
    name: "Canva",
    id: "canva",
    color: "canva",
  },
  {
    name: "Sheets",
    id: "sheets",
    color: "sheets",
  },
  {
    name: "Notion",
    id: "notion",
    color: "white",
  },
  {
    name: "Figma",
    id: "figma",
    color: "black",
  },
];

/* ========================================
   SOFTWARE ICONS
======================================== */

function SoftwareIcon({ id }: { id: string }) {
  const icons: Record<string, ReactNode> = {

    word: (
      <>
        <rect
          x="13"
          y="2"
          width="25"
          height="34"
          rx="3"
          fill="#c4ddff"
        />

        <path
          d="M18 9h16M18 15h16M18 21h16M18 27h16"
          stroke="#4285da"
          strokeWidth="2"
        />

        <rect
          x="1"
          y="9"
          width="23"
          height="24"
          rx="3"
          fill="#1754bb"
        />

        <text
          x="12.5"
          y="26"
          fontSize="17"
          fontWeight="bold"
          textAnchor="middle"
          fill="white"
        >
          W
        </text>
      </>
    ),

    excel: (
      <>
        <rect
          x="13"
          y="2"
          width="25"
          height="34"
          rx="3"
          fill="#b8ecd0"
        />

        <path
          d="M17 9h17M17 15h17M17 21h17M17 27h17M24 5v27M30 5v27"
          stroke="#3d9a67"
          strokeWidth="1.5"
        />

        <rect
          x="1"
          y="9"
          width="23"
          height="24"
          rx="3"
          fill="#087239"
        />

        <text
          x="12.5"
          y="26"
          fontSize="17"
          fontWeight="bold"
          textAnchor="middle"
          fill="white"
        >
          X
        </text>
      </>
    ),

    powerpoint: (
      <>
        <circle
          cx="24"
          cy="19"
          r="13"
          fill="#ffb992"
        />

        <path
          d="M24 6v13h13A13 13 0 0 0 24 6Z"
          fill="#ed6f46"
        />

        <rect
          x="1"
          y="9"
          width="23"
          height="24"
          rx="3"
          fill="#b83220"
        />

        <text
          x="12.5"
          y="26"
          fontSize="17"
          fontWeight="bold"
          textAnchor="middle"
          fill="white"
        >
          P
        </text>
      </>
    ),

    canva: (
      <text
        x="19"
        y="24"
        fontFamily="cursive"
        fontSize="14"
        fontStyle="italic"
        textAnchor="middle"
        fill="white"
      >
        Canva
      </text>
    ),

    sheets: (
      <>
        <path
          d="M7 1h18l8 8v28H7z"
          fill="white"
        />

        <path
          d="M25 1v9h8"
          fill="#a6dfbb"
        />

        <rect
          x="12"
          y="16"
          width="16"
          height="15"
          fill="none"
          stroke="#259e61"
          strokeWidth="2"
        />

        <path
          d="M12 21h16M12 26h16M20 16v15"
          stroke="#259e61"
          strokeWidth="1.5"
        />
      </>
    ),

    notion: (
      <>
        <rect
          x="3"
          y="3"
          width="32"
          height="32"
          rx="3"
          fill="white"
          stroke="#111"
          strokeWidth="2.5"
        />

        <text
          x="19"
          y="29"
          fontSize="29"
          fontFamily="Georgia"
          fontWeight="bold"
          fill="#111"
          textAnchor="middle"
        >
          N
        </text>
      </>
    ),

    figma: (
      <>
        <path
          d="M10 1h9v12h-9a6 6 0 0 1 0-12"
          fill="#f24e1e"
        />

        <path
          d="M19 1h9a6 6 0 0 1 0 12h-9"
          fill="#ff7262"
        />

        <path
          d="M10 13h9v12h-9a6 6 0 0 1 0-12"
          fill="#a259ff"
        />

        <circle
          cx="25"
          cy="19"
          r="6"
          fill="#1abcfe"
        />

        <path
          d="M10 25h9v6a6 6 0 1 1-9-6"
          fill="#0acf83"
        />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 38 38"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
}

/* ========================================
   SOFTWARE MARQUEE
======================================== */

export default function SoftwareMarquee() {
  return (
    <div className="nt-section">

      <h2 className="ns-title nt-title">
        Tools &amp; Software
      </h2>

      <div className="nt-marquee">

        <div className="nt-track">

          {Array.from(
            { length: 8 },
            (_, copy) => (
              <div
                className="nt-group"
                key={copy}
                aria-hidden={copy > 0}
              >

                {software.map((app) => (
                  <div
                    className="nt-app"
                    key={app.id}
                  >

                    <div
                      className={
                        `nt-tile nt-${app.color}`
                      }
                    >
                      <SoftwareIcon id={app.id} />
                    </div>

                    <span className="nt-caption">
                      {app.name}
                    </span>

                  </div>
                ))}

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}
