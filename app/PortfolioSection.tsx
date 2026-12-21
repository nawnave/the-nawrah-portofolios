"use client";

import { useRef, useState } from "react";
import "./PortfolioSection.css";

const CATEGORIES = [
  "Experiences",
  "Professional Experience",
  "Research",
  "Courses",
] as const;

type Category = (typeof CATEGORIES)[number];

type Project = {
  title: string;
  category: string;
  partner?: string;
  photo: string;
  metric: string;
  metricLabel: string;
  description: string;
  feedback?: string[];
};

type LeadershipRole = {
  title: string;
  period: string;
  photo: string;
  points: string[];
  metrics: {
    value: string;
    label: string;
  }[];
};

type PortfolioItem = {
  title: string;
  location: string;
  role: string;
  period: string;
  logo: string;
  photo: string;
  initials: string;
  points: string[];
  projects?: Project[];
  roles?: LeadershipRole[];
};

const portfolio: Record<Category, PortfolioItem[]> = {
  Experiences: [
    {
      title: "ASEAN Youth Organization",
      location: "Chapter Indonesia & Headquarters",
      role: "Head of Program Department",
      period: "Mar 2025 – Present",
      logo: "/projects/logo-ayo.png",
      photo: "/projects/ayo-head.jpg",
      initials: "AYO",

      points: [],

      roles: [
        {
          title: "Program Team Leader",
          period: "Mar 2025 – Feb 2026",
          photo: "/projects/ayo-team-leader.jpg",

          metrics: [
            {
              value: "297",
              label: "Applicants",
            },
            {
              value: "100%",
              label: "Panelist satisfaction",
            },
          ],

          points: [
            "Co-led the execution of a regional leadership program that attracted 297 applicants and achieved 100% panelist satisfaction.",

            "Managed international collaborations with AYO Japan and Ritsumeikan Asia Pacific University, coordinating stakeholder communication and collaborative program execution.",

            "Hosted the ASEAN Data Science Explorers program as Master of Ceremony, facilitating audience engagement and communication within a regional digital innovation ecosystem.",
          ],
        },

        {
          title: "Head of Program Department",
          period: "Feb 2026 – Present",
          photo: "/projects/ayo-head.jpg",

          metrics: [
            {
              value: "9",
              label: "Team members",
            },
            {
              value: "7",
              label: "Initiatives",
            },
            {
              value: "95%",
              label: "Participant satisfaction",
            },
            {
              value: "SGD 600",
              label: "Grant secured",
            },
          ],

          points: [
            "Led a 9-member program team across 7 initiatives, integrating participant feedback and performance monitoring into program planning and evaluation, achieving 95% participant satisfaction.",

            "Secured SGD 600 in international funding through Solve for Change Singapore to support a small business empowerment initiative, demonstrating initiative development and resource mobilization.",

            "Supported international program collaborations with AYO Japan and Ritsumeikan Asia Pacific University, contributing to cross-cultural engagement and strategic partnership development.",
          ],
        },
      ],

      projects: [
        {
          title: "AYO Support UMKM",
          category: "Business Development & Social Innovation",
          partner: "Solve for Change Singapore",
          photo: "/projects/ayo-umkm.jpg",
          metric: "SGD 600",
          metricLabel: "International grant secured",
          description:
            "A small business empowerment initiative supporting Indonesian micro, small, and medium enterprises. The project secured international funding through Solve for Change Singapore to support its development and implementation.",
        },

        {
          title: "Regional Leadership Program",
          category: "Audience Acquisition & Program Execution",
          photo: "/projects/ayo-leadership.jpg",
          metric: "297",
          metricLabel: "Applicants",
          description:
            "A regional leadership initiative that attracted 297 applicants and achieved 100% panelist satisfaction through collaborative program planning, stakeholder coordination, and execution.",
        },

        {
          title: "AYO Japan Collaboration",
          category: "International Strategic Partnership",
          partner: "AYO Japan & Ritsumeikan APU",
          photo: "/projects/ayo-japan.jpg",
          metric: "Japan",
          metricLabel: "International collaboration",
          description:
            "An international collaboration involving AYO Japan and Ritsumeikan Asia Pacific University, supporting cross-cultural engagement and collaborative program development.",
        },

        {
          title: "ASEAN Data Science Explorers",
          category: "Digital Innovation & Audience Engagement",
          photo: "/projects/ayo-adse.jpg",
          metric: "MC",
          metricLabel: "Master of Ceremony",
          description:
            "Contributed as Master of Ceremony to a regional data science initiative, supporting audience engagement, professional communication, and program facilitation.",
        },

        {
          title: "ASEAN Youth Conversation 2026",
          category: "Regional Representation",
          photo: "/projects/ayo-conversation.jpg",
          metric: "2026",
          metricLabel: "Indonesian representative",
          description:
            "Represented ASEAN Youth Organization Chapter Indonesia at the ASEAN Youth Conversation, Debate, and Quiz in Penang, Malaysia, engaging in regional dialogue and cross-cultural communication.",
        },
      ],
    },
    {
  title: "United Nations Association Indonesia",
  location: "Indonesia",
  role: "YOUR ROLE",
  period: "YOUR PERIOD",

  logo: "/projects/logo-unai.png",
  photo: "/projects/unai-overview.jpg",
  initials: "UNAI",

  points: [
    "Led a two-day training and mentoring program for 6 regional project teams, strengthening project execution capabilities.",

    "Led the evaluation of 48 project proposals and oversaw performance-based Monitoring & Evaluation (M&E).",

    "Coordinated 15+ cross-sector partners to expand program reach.",

    "Developed implementation guidelines and internal briefs to ensure team alignment and consistent program execution.",
  ],
},
{
  title: "AIESEC in UNHAS",
  location: "Makassar, Indonesia",
  role: "Program Staff — EwA Local Project",
  period: "Oct 2023 – Jan 2025",

  logo: "/projects/logo-aiesec.png",
  photo: "/projects/aiesec-program-staff.jpg",
  initials: "AIESEC",

  points: [
    "Coordinated SDG-based programs for 460+ participants, achieving a 95% success rate.",

    "Managed Summer and Winter Local Projects, generating over IDR 35 million in revenue.",

    "Mentored 8 new members through onboarding and weekly performance evaluations.",
  ],

  roles: [
    {
      title: "Program Staff — EwA Local Project",
      period: "Sep 2024 – Nov 2024",
      photo: "/projects/aiesec-program-staff.jpg",

      points: [
        "Coordinated SDG-based programs for 460+ participants, achieving a 95% success rate.",

        "Managed Summer and Winter Local Projects, generating over IDR 35 million in revenue.",

        "Prepared 12+ meeting minutes and completed audit documentation with zero findings.",

        "Mentored 8 new members through structured onboarding and weekly performance evaluations.",

        "Represented Indonesia in Cultural Space Local Project, engaging with delegates from South Korea, India, and Sri Lanka.",
      ],

      metrics: [
        { value: "460+", label: "Participants" },
        { value: "95%", label: "Success Rate" },
        { value: "IDR 35M+", label: "Revenue" },
      ],
    },

    {
      title: "Vice President of Program — Makassar Youth Leadership Conference 13.0",
      period: "Jun 2024 – Dec 2024",
      photo: "/projects/aiesec-mylc.jpg",

      points: [
        "Achieved 100% completion of conference preparations, ensuring operational and logistical readiness.",

        "Organized and briefed facilitators and leadership representatives from AIESEC in UNHAS and AIESEC Indonesia.",

        "Managed conference operations and adapted presentation materials to support seamless event execution.",

        "Coordinated speaker assistance for AIESEC Indonesia representatives during their visit to Makassar.",

        "Collaborated with Telkomsel as a guest presenter to support community engagement and partnership initiatives.",
      ],

      metrics: [
        { value: "100%", label: "Event Readiness" },
      ],
    },

    {
      title: "Finance & Logistics Committee — Schoters x AIESEC in UNHAS",
      period: "Oct 2024",
      photo: "/projects/aiesec-schoters.jpg",

      points: [
        "Managed an IDR 16.8 million budget through effective cash flow management and cost control.",

        "Oversaw budgeting, invoicing, and expense tracking in compliance with internal financial policies.",

        "Prepared financial reports to support decision-making and post-event performance evaluation.",

        "Coordinated vendors and internal teams to ensure secure payments and timely logistical execution.",
      ],

      metrics: [
        { value: "IDR 16.8M", label: "Managed Budget" },
      ],
    },

    {
      title: "Probation Phase Mentor — Join AIESEC",
      period: "Jun 2024 – Jan 2025",
      photo: "/projects/aiesec-mentor.jpg",

      points: [
        "Mentored 8 team members by providing structured resources, discussion spaces, and weekly meeting schedules.",

        "Facilitated effective communication and collaboration to encourage active participation throughout the probation program.",

        "Monitored attendance and evaluated team assignments to support individual development.",
      ],

      metrics: [
        { value: "8", label: "Mentees" },
        { value: "3 Months", label: "Mentoring Program" },
      ],
    },

    {
      title: "Local Project Representative — Youth Today Local Project Fair 2.0",
      period: "Apr 2024",
      photo: "/projects/aiesec-youth-today.jpg",

      points: [
        "Represented AIESEC Local Project by communicating program objectives and activities to 70+ youth participants.",

        "Engaged prospective participants through interactive discussions to encourage active program participation.",
      ],

      metrics: [
        { value: "70+", label: "Youth Participants" },
      ],
    },

    {
      title: "Probation Phase Delegate — Join AIESEC",
      period: "Oct 2023 – Dec 2023",
      photo: "/projects/aiesec-delegate.jpg",

      points: [
        "Developed SanitAction, a project addressing SDG 6: Clean Water and Sanitation.",

        "Participated in cross-departmental induction and evaluation sessions, developing organizational knowledge and project management capabilities.",
      ],

      metrics: [
        { value: "SDG 6", label: "Project Focus" },
      ],
    },
  ],
},
{
  title: "Wirausaha Merdeka",
  location: "Makassar, Indonesia",
  role: "Entrepreneurship Program Participant — SPARK-U UMI",
  period: "Sep 2024 – Nov 2024",

  logo: "/projects/logo-wmk.png",
  photo: "/projects/wmk-overview.jpg",
  initials: "WMK",

  points: [
    "Won 1st Place in Best Business Validation among 35+ teams by validating three food product concepts with 60 respondents.",

    "Managed an IDR 6.9 million budget for cost planning, market mapping, and product prototype development.",

    "Generated IDR 719,000 in sales during an eight-hour Demo Day, testing product performance in a real-market setting.",

    "Completed six workshops and five mentoring sessions covering public speaking, financial management, design thinking, and business legal compliance.",
  ],
},
  ],

  "Professional Experience": [
     {
      title: "Terima Kasih Official",
      location: "Makassar, Indonesia",
      role: "Chief Operating Officer & Team Leader Event Management",
      period: "Sept 2025 – Dec 2026",
      logo: "/projects/logo-terimakasih.png",
      photo: "/projects/teka-overview.jpg",
      initials: "TK",

      points: [
        "Managed strategic partnerships across 40+ corporate, educational, and community organizations, coordinated 1,118 volunteers, and maintained 98% stakeholder satisfaction.",

        "Coordinated the end-to-end execution of 70+ programs, combining audience engagement, project planning, and performance monitoring through a centralized dashboard, achieving 4.8/5 satisfaction.",

        "Conducted budget reviews and standardized financial reporting across 90+ programs to support resource allocation, operational efficiency, and partner transparency.",
      ],

      projects: [
        {
          title: "Jelajah Kasih I & II",
          category: "Experiential Community Engagement",
          photo: "/projects/teka-jelajah.jpg",
          metric: "42",
          metricLabel: "Participant engagements",
          description:
            "A recurring experiential volunteering initiative across two editions, combining creative activities, outdoor experiences, and meaningful interactions with children. The program encouraged social connection, collaborative learning, and community engagement.",
          feedback: [
            "Thank you for creating such a warm, well-organized, and thoughtful activity. I am happy to have been part of it.",
            "My favorite moment was bonding with the children, especially when we created photo frames together.",
            "The atmosphere was incredibly positive and energetic. We learned to appreciate life and made many new friends.",
            "Thank you for the opportunity and valuable experience. This activity was meaningful and provided many learning opportunities.",
          ],
        },

        {
          title: "Warna Diri",
          category: "Inclusive Community Engagement",
          partner: "Saraswati Fellowship",
          photo: "/projects/teka-warna-diri.jpg",
          metric: "15",
          metricLabel: "Volunteers",
          description:
            "An inclusive creative initiative connecting volunteers with children at SSDI through accessible phone strap crafting activities. The program encouraged self-expression, creativity, and meaningful social interaction, concluding with a shared iftar.",
        },

        {
          title: "Blooming Moments",
          category: "Collaborative Community Activation",
          partner: "Mall Ratu Indah",
          photo: "/projects/teka-mari.jpg",
          metric: "18",
          metricLabel: "Volunteers",
          description:
            "An intergenerational engagement initiative featuring flower arrangement, letter writing, and meaningful conversations with elderly participants. The experience fostered emotional connection, empathy, and shared creativity.",
          feedback: [
            "Seeing their happy smiles and pride in their flower arrangements created truly beautiful memories.",
            "This experience taught me about empathy, compassion, and the importance of giving attention to others.",
            "I hope positive activities like this continue and inspire more people to share kindness.",
          ],
        },

        {
          title: "Words & Wonders",
          category: "Educational Engagement",
          partner: "Ruangguru English Academy",
          photo: "/projects/teka-ruangguru.jpg",
          metric: "16",
          metricLabel: "Volunteers",
          description:
            "An interactive English learning experience for children at Nurul Akbar Orphanage, combining vocabulary games, creative drawing, sentence-building activities, and group presentations to encourage confidence and participation.",
        },

        {
          title: "Back to School",
          category: "Educational Community Activation",
          partner: "International Workplace Group",
          photo: "/projects/teka-wag.jpg",
          metric: "6",
          metricLabel: "Volunteers",
          description:
            "A collaborative initiative encouraging children to express their aspirations through personalized pencil case decoration and a Tree of Hopes activity, combining creativity with future-oriented learning.",
          feedback: [
            "Bonding with the children at the orphanage.",
            "Painting.",
            "Fun and active.",
          ],
        },

        {
          title: "Rupa Nusantara",
          category: "Cultural Experience Development",
          photo: "/projects/teka-batik.jpg",
          metric: "22",
          metricLabel: "Participants",
          description:
            "A hands-on cultural learning experience introducing participants to traditional batik techniques, patterns, and cultural heritage through guided creative practice.",
          feedback: [
            "I learned about batik, its production process, different types, and patterns.",
            "The material was very insightful, and the Terima Kasih team was really fun.",
            "The learning experience was comprehensive, and the instructor guided us throughout the practice.",
          ],
        },

        {
          title: "Looping Lounge",
          category: "Creative Community Experience",
          photo: "/projects/teka-looping.jpg",
          metric: "19",
          metricLabel: "Participants",
          description:
            "A creative learning experience introducing yarn crafting in a supportive environment, encouraging relaxation, focus, personal creativity, and social interaction.",
          feedback: [
            "I loved the warm and comfortable atmosphere. The teaching was relaxed but clear, making knitting enjoyable.",
            "Knitting helped me focus, and I enjoyed learning something new while meeting new friends.",
          ],
        },

        {
          title: "NatureInk Lab",
          category: "Sustainable Creative Experience",
          partner: "KaKel",
          photo: "/projects/teka-natureink.jpg",
          metric: "10",
          metricLabel: "Participants",
          description:
            "A sustainable creative workshop introducing eco-print techniques through natural materials and tote bag customization, alongside insights into creative entrepreneurship.",
          feedback: [
            "The Terima Kasih team welcomed us warmly, and the instructors shared incredible knowledge.",
            "This activity made me more excited to learn about business.",
            "I enjoyed learning how to decorate a tote bag using eco-print techniques.",
          ],
        },
      ],
       },
       {
  title: "Abdination Indonesia",
  location: "Remote, Indonesia",
  role: "International Conference Vice Project Coordinator, Program Development",
  period: "Apr 2025 – Sept 2025",

  logo: "/projects/logo-abdination.png",
  photo: "/projects/abdination-overview.jpg",
  initials: "AI",

  points: [
    "Developed 7+ project proposals and 10+ Terms of Reference, defining project scope, deliverables, and stakeholder responsibilities.",

    "Managed a USD 9,375 international conference budget, supporting financial planning and resource allocation.",

    "Coordinated cross-functional content and design teams for an international conference and 3+ webinars, aligning program development with project objectives.",
  ],
},
  {
    title: "Directorate General of Customs and Excise",
    location: "KPPBC TMP B Makassar, Indonesia",
    role: "General Subdivision Intern",
    period: "Jun 2025 – Jul 2025",

    logo: "/projects/logo-beacukai.png",
    photo: "/projects/beacukai-overview.jpg",
    initials: "BC",

    points: [
      "Assisted revenue treasury operations and financial administration, supporting financial accuracy, reporting compliance, and operational transparency.",

      "Managed the digital archiving of 500+ official documents through the SatuKemenkeu platform, supporting document organization and administrative efficiency.",

      "Prepared and processed national tobacco excise data covering the 2023–2025 period, supporting data accuracy and administrative reporting.",
    ],
  },
],
  Research: [],
  Courses: [],
};

function Arrow({
  direction,
}: {
  direction: "left" | "right";
}) {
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
      <path
        d={
          direction === "left"
            ? "M15 5L8 12L15 19"
            : "M9 5L16 12L9 19"
        }
      />
    </svg>
  );
}

function PortfolioImage({
  src,
  alt,
  fallback,
}: {
  src?: string;
  alt: string;
  fallback: string;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="pe-image-fallback">
      <span>{fallback}</span>
    </div>
  );
}

function HighlightNumbers({ text }: { text: string }) {
  const parts = text.split(
    /(\d[\d,]*(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?(?:\+|%)?)/g
  );

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index}>{part}</strong>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

function Testimonials({ feedback }: { feedback: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const element = track.current;
    if (!element) return;

    const card = element.firstElementChild;

    const distance = card
      ? card.getBoundingClientRect().width + 20
      : 250;

    element.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }

  return (
    <div className="pe-testimonials">
      <div className="pe-testimonial-heading">
        <h4>Selected Participant Testimonials</h4>

        <div className="pe-testimonial-arrows">
          <button
            type="button"
            className="pe-arrow"
            aria-label="Previous testimonial"
            onClick={() => move(-1)}
          >
            <Arrow direction="left" />
          </button>

          <button
            type="button"
            className="pe-arrow"
            aria-label="Next testimonial"
            onClick={() => move(1)}
          >
            <Arrow direction="right" />
          </button>
        </div>
      </div>

      <div className="pe-testimonial-track" ref={track}>
        {feedback.map((quote, index) => (
          <div className="pe-testimonial" key={index}>
            <span className="pe-quote-mark">“</span>
            <p>{quote}</p>
            <span className="pe-quote-author">
              Participant · Translated excerpt
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceCard({ item }: { item: PortfolioItem }) {
  const [mode, setMode] = useState<"overview" | "projects">(
    "overview"
  );

  const [projectIndex, setProjectIndex] = useState(0);
  const roles = item.roles || [];

const [roleIndex, setRoleIndex] = useState(
  Math.max(0, roles.length - 1)
);

const selectedRole = roles[roleIndex];

const currentRole = selectedRole?.title || item.role;

const currentPeriod = selectedRole?.period || item.period;

const currentPoints = selectedRole?.points || item.points;

  const projects = item.projects || [];
  const project = projects[projectIndex];

  const showProject = mode === "projects" && !!project;

  const currentPhoto = showProject
  ? project.photo
  : selectedRole?.photo || item.photo;

  function changeProject(direction: number) {
    if (!projects.length) return;

    setProjectIndex(
      (current) =>
        (current + direction + projects.length) %
        projects.length
    );
  }

  return (
    <article className="pe-card pe-expanded-card">

      <div className="pe-card-header">
        <div className="pe-small-logo">
          <PortfolioImage
            src={item.logo}
            alt={item.title}
            fallback={item.initials}
          />
        </div>

        <div>
          <h3 className="pe-company">{item.title}</h3>
          <span className="pe-location">
            {item.location}
          </span>
        </div>
      </div>

      {projects.length > 0 && (
        <div className="pe-mode-switch">
          <button
            type="button"
            className={
              mode === "overview"
                ? "pe-mode pe-mode-active"
                : "pe-mode"
            }
            onClick={() => setMode("overview")}
          >
            Overview
          </button>

          <button
            type="button"
            className={
              mode === "projects"
                ? "pe-mode pe-mode-active"
                : "pe-mode"
            }
            onClick={() => setMode("projects")}
          >
            Featured Projects
          </button>
        </div>
      )}

      {showProject && (
        <div className="pe-project-top">
          <span className="pe-project-counter">
            PROJECT {String(projectIndex + 1).padStart(2, "0")}
            {" / "}
            {String(projects.length).padStart(2, "0")}
          </span>

          <div className="pe-project-arrows">
            <button
              type="button"
              className="pe-arrow"
              aria-label="Previous project"
              onClick={() => changeProject(-1)}
            >
              <Arrow direction="left" />
            </button>

            <button
              type="button"
              className="pe-arrow"
              aria-label="Next project"
              onClick={() => changeProject(1)}
            >
              <Arrow direction="right" />
            </button>
          </div>
        </div>
      )}

{!showProject && roles.length > 0 && (
  <div className="pe-leadership-journey">

    <div className="pe-journey-heading">
      <span>LEADERSHIP JOURNEY</span>
      <span>{item.period}</span>
    </div>

    <div className="pe-journey-track">
      {roles.map((entry, index) => (
        <button
          type="button"
          key={entry.title}
          aria-pressed={roleIndex === index}
          className={
            roleIndex === index
              ? "pe-role-card pe-role-active"
              : "pe-role-card"
          }
          onClick={() => setRoleIndex(index)}
        >
          <span className="pe-role-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <strong>{entry.title}</strong>

          <span className="pe-role-period">
            {entry.period}
          </span>

          {entry.period.includes("Present") && (
            <span className="pe-current-position">
              <span className="pe-current-dot" />
              Current position
            </span>
          )}
        </button>
      ))}
    </div>

  </div>
)}

      <div className="pe-card-body">
        <div className="pe-activity-panel">
          <PortfolioImage
            key={currentPhoto}
            src={currentPhoto}
            alt={showProject ? project.title : item.title}
            fallback="Activity documentation"
          />
        </div>

        {showProject ? (
          <div
            className="pe-project-information pe-fade"
            key={projectIndex}
          >
            <span className="pe-project-category">
              {project.category}
            </span>

            <h4 className="pe-project-title">
              {project.title}
            </h4>

            {project.partner && (
              <span className="pe-project-partner">
                In collaboration with {project.partner}
              </span>
            )}

            <div className="pe-project-metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>

            <p className="pe-project-description">
              {project.description}
            </p>
          </div>
        ) : (
          <div className="pe-information pe-fade">
            <div className="pe-meta">
              <div className="pe-meta-pill">
                {item.role}
              </div>

              <div className="pe-meta-pill">
                {item.period}
              </div>
            </div>

          {selectedRole && (
  <div className="pe-role-metrics">
    {selectedRole.metrics.map((metric) => (
      <div
        className="pe-role-metric"
        key={metric.label}
      >
        <strong>{metric.value}</strong>
        <span>{metric.label}</span>
      </div>
    ))}
  </div>
)}

            <div className="pe-responsibilities">
              {item.points.map((point, index) => (
                <div
                  className="pe-responsibility"
                  key={index}
                >
                  <div className="pe-responsibility-icon">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p>
                    <HighlightNumbers text={point} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showProject &&
        project.feedback &&
        project.feedback.length > 0 && (
          <Testimonials
            key={projectIndex}
            feedback={project.feedback}
          />
        )}

      {showProject && (
        <div className="pe-project-dots pe-dots">
          {projects.map((entry, index) => (
            <button
              type="button"
              key={entry.title}
              aria-label={`View project ${index + 1}`}
              className={
                projectIndex === index
                  ? "pe-dot pe-dot-active"
                  : "pe-dot"
              }
              onClick={() => setProjectIndex(index)}
            />
          ))}
        </div>
      )}
    </article>
  );
}

function ExperiencePreview({
  item,
  direction,
  onClick,
}: {
  item?: PortfolioItem;
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`pe-side-preview pe-side-${direction}`}
      disabled={!item}
      onClick={onClick}
    >
      <span className="pe-side-visual">
        <span className="pe-side-paper">
          <PortfolioImage
            key={item?.logo || direction}
            src={item?.logo}
            alt={item?.title || "Experience"}
            fallback={item?.initials || "+"}
          />
        </span>
      </span>

      <span className="pe-side-details">
        <strong className="pe-side-name">
          {item?.title || "Experience"}
        </strong>

        <span className="pe-side-role">
          {item?.role || "Experience to be added"}
        </span>

        {item?.period && (
          <span className="pe-side-period">
            {item.period}
          </span>
        )}
      </span>
    </button>
  );
}
type ResearchPaper = {
  title: string;
  category: string;
  accreditation: string;
  status: string;
  photo: string;
  tags: string[];
  link: string;
};

const researchPapers: ResearchPaper[] = [
  {
    title:
      "Exploring the Role of Green Accounting in Shaping ESG Disclosure and Corporate Profitability: A Systematic Literature Review",

    category: "Sustainability & ESG",
    accreditation: "SINTA 5",
    status: "Published",
    photo: "/projects/research-green-accounting.jpg",

    tags: [
      "Green Accounting",
      "ESG Disclosure",
      "Corporate Profitability",
      "Systematic Literature Review",
    ],

    link: "",
  },

  {
    title:
      "The Effect of Audit Committee and Firm Size on Financial Restatements: A Substantive Testing Perspective on Indonesia Stock Exchange-Listed Companies 2021–2023",

    category: "Auditing & Corporate Governance",
    accreditation: "SINTA 5",
    status: "Published",
    photo: "/projects/research-audit-committee.jpg",

    tags: [
      "Audit Committee",
      "Firm Size",
      "Financial Restatements",
      "Financial Reporting",
    ],

    link: "",
  },

  {
    title:
      "The Effect of Cash Management on the Profitability and Liquidity of Manufacturing Companies Listed on the Indonesia Stock Exchange (IDX), 2022–2024",

    category: "Corporate Finance",
    accreditation: "SINTA 5",
    status: "Published",
    photo: "/projects/research-cash-management.jpg",

    tags: [
      "Cash Management",
      "Profitability",
      "Liquidity",
      "Financial Analysis",
    ],

    link: "",
  },

  {
    title:
      "Implementation of A’Bulo Sibatang Values in Good Corporate Governance (GCG)",

    category: "Corporate Governance & Local Wisdom",
    accreditation: "",
    status: "",
    photo: "/projects/research-abulo-sibatang.jpg",

    tags: [
      "Local Wisdom",
      "Corporate Governance",
      "Business Ethics",
    ],

    link: "",
  },
];
function ResearchGallery() {
  return (
    <div className="research-gallery">

      {/* RESEARCH STATISTICS */}

      <div className="research-statistics">

        <div className="research-stat">
          <h2>04</h2>
          <span>Research Papers</span>
        </div>

        <div className="research-stat-divider" />

        <div className="research-stat">
          <h2>03</h2>
          <span>SINTA 5 Publications</span>
        </div>

      </div>

      {/* RESEARCH CARDS */}

      <div className="research-list">

        {researchPapers.map((paper, index) => (

          <article
            className="research-card"
            key={paper.title}
          >

            {/* PAPER THUMBNAIL */}

            <div className="research-thumbnail">

              <div className="research-paper-placeholder">
                <span>RESEARCH</span>
                <strong>
                  {String(index + 1).padStart(2, "0")}
                </strong>
                <span>PAPER</span>
              </div>

              <img
                src={paper.photo}
                alt={paper.title}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

            </div>

            {/* PAPER INFORMATION */}

            <div className="research-content">

              <div className="research-meta">

                <span className="research-category">
                  {paper.category}
                </span>

                {paper.accreditation && (
                  <span className="research-index">
                    {paper.accreditation}
                  </span>
                )}

                {paper.status && (
                  <span className="research-status">
                    <span className="research-status-dot" />
                    {paper.status}
                  </span>
                )}

              </div>

              <h3>{paper.title}</h3>

              <div className="research-tags">

                {paper.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              <div className="research-actions">

                {paper.link ? (
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-read-button"
                  >
                    Read Full Paper
                    <span>↗</span>
                  </a>
                ) : (
                  <span className="research-link-pending">
                    Paper link coming soon
                  </span>
                )}

              </div>

            </div>

          </article>

        ))}

      </div>

    </div>
  );
}
type Course = {
  title: string;
  issuer: string;
  year: string;
  photo: string;
  tags: string[];
  link: string;
};

const courses: Course[] = [
  {
    title: "Project Management Capstone",
    issuer: "IBM · Coursera",
    year: "2026",
    photo: "/projects/course-ibm-project.jpg",
    tags: ["Project Management", "Strategic Planning"],
    link: "",
  },
  {
    title: "An Introduction to Central Banking and Foreign Exchange",
    issuer: "Columbia Courseworks",
    year: "2026",
    photo: "/projects/course-columbia-banking.jpg",
    tags: ["Monetary Policy", "Foreign Exchange"],
    link: "",
  },
  {
    title: "Decentralized Finance: Markets, Protocols, and Design",
    issuer: "Columbia Courseworks",
    year: "2026",
    photo: "/projects/course-columbia-defi.jpg",
    tags: ["DeFi", "Financial Markets"],
    link: "",
  },
  {
    title: "Business Sustainability",
    issuer: "IBM · Coursera",
    year: "2026",
    photo: "/projects/course-ibm-sustainability.jpg",
    tags: ["Sustainability", "Business Strategy"],
    link: "",
  },
];

function CoursesGallery() {
  return (
    <div className="courses-gallery">
      <div className="research-statistics">
        <div className="research-stat">
          <h2>
            {String(courses.length).padStart(2, "0")}
          </h2>
          <span>Courses & Certifications</span>
        </div>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <article
            className="course-card"
            key={course.title}
          >
            <div className="course-thumbnail">
              <PortfolioImage
                src={course.photo}
                alt={course.title}
                fallback={course.issuer}
              />
            </div>

            <div className="course-content">
              <div className="course-meta">
                <span>{course.issuer}</span>
                <span>{course.year}</span>
              </div>

              <h3>{course.title}</h3>

              <div className="research-tags">
                {course.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {course.link ? (
                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="research-read-button"
                >
                  View Certificate ↗
                </a>
              ) : (
                <span className="research-link-pending">
                  Certificate link coming soon
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
export default function PortfolioSection() {
  const [category, setCategory] =
    useState<Category>("Experiences");

  const [activeIndex, setActiveIndex] = useState(0);

  const items = portfolio[category];
  const activeItem = items[activeIndex];

  function changeExperience(direction: number) {
    if (items.length < 2) return;

    setActiveIndex(
      (current) =>
        (current + direction + items.length) %
        items.length
    );
  }

  const previousItem =
    items.length > 1
      ? items[
          (activeIndex - 1 + items.length) % items.length
        ]
      : undefined;

  const nextItem =
    items.length > 1
      ? items[(activeIndex + 1) % items.length]
      : undefined;

  return (
    <section
      id="portfolio"
      className="pf-fan-section pe-section"
    >
      <div className="pe-content">
        <h2 className="pe-heading">
          Explore My Portfolio.
        </h2>

        <div className="pe-tabs">
          {CATEGORIES.map((entry) => (
            <button
              type="button"
              key={entry}
              className={
                category === entry
                  ? "pe-tab pe-tab-active"
                  : "pe-tab"
              }
              onClick={() => {
                setCategory(entry);
                setActiveIndex(0);
              }}
            >
              {entry === "Research"
  ? "Research & Publications"
  : entry === "Courses"
  ? "Courses & Certifications"
  : entry}
            </button>
          ))}
        </div>

        <div className="pe-frame">
  {category === "Research" ? (
    <ResearchGallery />
  ) : category === "Courses" ? (
    <CoursesGallery />
  ) : activeItem ? (
            <>
              <div className="pe-carousel-layout">

                <div className="pe-side-slot">
                  <ExperiencePreview
                    direction="left"
                    item={previousItem}
                    onClick={() => changeExperience(-1)}
                  />
                </div>

                <div className="pe-track pe-static-track">
                  <ExperienceCard
                    key={`${category}-${activeIndex}`}
                    item={activeItem}
                  />
                </div>

                <div className="pe-side-slot">
                  <ExperiencePreview
                    direction="right"
                    item={nextItem}
                    onClick={() => changeExperience(1)}
                  />
                </div>

              </div>

              <div className="pe-navigation">
                <button
                  type="button"
                  className="pe-arrow"
                  aria-label="Previous experience"
                  disabled={items.length < 2}
                  onClick={() => changeExperience(-1)}
                >
                  <Arrow direction="left" />
                </button>

                <div className="pe-dots">
                  {items.map((entry, index) => (
                    <button
                      type="button"
                      key={entry.title}
                      aria-label={`View experience ${index + 1}`}
                      className={
                        index === activeIndex
                          ? "pe-dot pe-dot-active"
                          : "pe-dot"
                      }
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="pe-arrow"
                  aria-label="Next experience"
                  disabled={items.length < 2}
                  onClick={() => changeExperience(1)}
                >
                  <Arrow direction="right" />
                </button>
              </div>
            </>
          ) : (
            <div className="pe-empty">
              <h3>{category}</h3>
              <p>Portfolio content coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}