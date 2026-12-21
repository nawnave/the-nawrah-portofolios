
import "./SkillsSection.css";
import SoftwareMarquee from "./SoftwareMarquee";

const skills = [
  {
    name: "Strategic Planning",
    icon: "target",
    color: "blue",
  },
  {
    name: "Business Development",
    icon: "growth",
    color: "lime",
  },
  {
    name: "Project Management",
    icon: "briefcase",
    color: "mint",
  },
  {
    name: "Program Management",
    icon: "clipboard",
    color: "yellow",
  },
  {
    name: "Project Development",
    icon: "folder",
    color: "peach",
  },
  {
    name: "Grant Management",
    icon: "grant",
    color: "purple",
  },
  {
    name: "Partnership Management",
    icon: "handshake",
    color: "pink",
  },
  {
    name: "Client Relationship Management",
    icon: "people",
    color: "blue",
  },
  {
    name: "Accounting Fundamentals",
    icon: "calculator",
    color: "mint",
  },
  {
    name: "Risk Management Awareness",
    icon: "shield",
    color: "purple",
  },
  {
    name: "Quality Management Systems Awareness",
    icon: "award",
    color: "yellow",
  },
];

/* ========================================
   OUTLINE SKILL ICONS
======================================== */

function SkillIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <path d="m12 12 8-8M16 4h4v4" />
      </>
    ),

    growth: (
      <path d="M3 20V13h4v7M10 20V9h4v11M17 20V5h4v15M3 9l7-5 4 2 7-4" />
    ),

    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V3h8v4M3 12h18" />
        <rect x="10" y="10" width="4" height="4" rx="1" />
      </>
    ),

    clipboard: (
      <>
        <rect x="5" y="4" width="15" height="18" rx="2" />
        <path d="M9 3h7v4H9zM8 11l2 2 3-3M15 12h2M8 17l2 2 3-3M15 18h2" />
      </>
    ),

    folder: (
      <path d="M3 6h7l2 3h9v11H3zM3 9h18" />
    ),

    grant: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="M12 5v6M10 6h3l1 2h-4l1 2h3M3 17h5l4 3 8-5M3 21h10l8-5" />
      </>
    ),

    handshake: (
      <path d="m3 9 5-5 5 2 3-2 5 5-3 7-5 4-7-5zM8 10l4-4M10 13l5 4M7 15l4 4" />
    ),

    people: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3zM17 3a4 4 0 0 1 0 8M18 14a5 5 0 0 1 4 5v2" />
      </>
    ),

    calculator: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M8 6h8M8 10h1M15 10h1M8 14h1M15 14h1M8 18h1M15 18h1" />
      </>
    ),

    shield: (
      <path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM8 12l3 3 5-6" />
    ),

    award: (
      <>
        <circle cx="12" cy="10" r="7" />
        <path d="m8 10 3 3 5-6M7 16l-2 6 7-3 7 3-2-6" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ========================================
   INFINITE MARQUEE
======================================== */

function SkillMarquee({
  items,
  reverse = false,
}: {
  items: typeof skills;
  reverse?: boolean;
}) {
  return (
    <div className="ns-marquee">
      <div
        className={`ns-track ${
          reverse ? "ns-reverse" : ""
        }`}
      >
        {[0, 1, 2, 3].map((copy) => (
          <div
            className="ns-group"
            key={copy}
            aria-hidden={copy > 0}
          >
            {items.map((skill) => (
              <div
                key={skill.name}
                className={
                  `ns-skill ns-${skill.color}`
                }
              >
                <SkillIcon name={skill.icon} />

                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========================================
   MAIN SKILLS SECTION
======================================== */

export default function SkillsSection() {
  return (
    <section
      className="naw-skills-section"
      id="skills"
      aria-label="Hard Skills"
    >
      <h2 className="ns-title">
        Hard Skills
      </h2>

      {/* Row 1 — left to right */}

      <SkillMarquee
        items={skills.slice(0, 6)}
        reverse
      />

      {/* Row 2 — right to left */}

      <SkillMarquee
        items={skills.slice(6)}
      />
      <SoftwareMarquee />
    </section>
  );
}
