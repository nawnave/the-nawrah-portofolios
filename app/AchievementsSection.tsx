
"use client";

import { useState } from "react";
import "./AchievementsSection.css";

/* ========================================
   ACHIEVEMENT DATA
======================================== */

const YEARS = [
  2022, 2023, 2024, 2025, 2026, 2027,
] as const;

type Year = (typeof YEARS)[number];

type Achievement = {
  title: string;
  category: string;
  announcementUrl?: string;
  showAnnouncement?: boolean;
  points: string[];
  image?: string;
};

const achievements: Record<Year, Achievement[]> = {
  
2022: [
  {
    title:
      "Gold Medal National Science & Social Competition 5.0, English Category",

    category:
      "National Academic Competition | October 2022",

    announcementUrl:
      "https://drive.google.com/file/d/1JFzSGESADDOkQMgs0uVdq1vvxj6AFrxk/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Secured a gold medal in the English category of a national-level academic competition for senior high school students.",
      "Competed in a national academic competition organized by CV Divya Cahaya Prestasi on 7 - 9 October 2022.",
    ],
  },
],

  
2023: [
  {
    title:
      "Best Participant in English Speaking | Accounting English Camp",

    category:
      "Faculty of Economics and Business, Universitas Negeri Makassar",

    announcementUrl:
      "https://drive.google.com/file/d/1lcx85hEQxAorUG_6DLEumCsFM7Wrd3dv/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Recognized as the Best Participant in English Speaking at the Accounting English Camp.",
      "Demonstrated English communication skills through the faculty's English language development program.",
    ],
  },

  {
    title:
      "Selected Probation Member | Join AIESEC in UNHAS",

    category:
      "Youth Leadership Organization | Competitive Selection",

    announcementUrl:
      "https://www.instagram.com/p/C0tQxQ9y-EM/?img_index=1",

    showAnnouncement: true,

    points: [
      "Selected as one of 38 successful probation members from a pool of 5,000 candidates.",
      "Successfully passed a competitive selection process with a selection rate of approximately 0.76%.",
    ],
  },
],

  
2024: [
  {
    title:
      "Awardee | International Leadersity Youth Summit",

    category:
      "International Youth Leadership Program",

    announcementUrl:
      "https://drive.google.com/file/d/18Ov4Z-NRd9DIxdGe3g-dCqWPrXx2EhGT/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Selected as an awardee of a seven-week international youth leadership program organized by Leadersity, a 2023 SUSI alumni-led initiative.",
      "Engaged in project development within a youth leadership program focused on dialogue, diversity, and collaborative social innovation.",
    ],
  },

  {
    title:
      "1st Place Best Business Validation Award | Wirausaha Merdeka Program, UMI",

    category:
      "Entrepreneurship and Business Development",

    announcementUrl:
      "https://drive.google.com/file/d/1aA7uCsPV6CQhYHY8Rs14E1GjCzIYOHnR/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Secured first place out of 40 competing teams in the Best Business Validation category of the Wirausaha Merdeka Program at Universitas Muslim Indonesia.",
      "Contributed to the team's business development and market validation efforts, earning recognition for its business validation performance.",
    ],
  },
],

 
2025: [
  {
    title:
      "Scholarship Recipient | Daerah untuk Negeri",

    category:
      "Educational Scholarship & Community Development",

    announcementUrl:
      "https://www.instagram.com/p/DLzeCelzNEc/?img_index=7",

    showAnnouncement: true,

    points: [
      "Awarded full tuition fee coverage for the fifth and sixth semesters of undergraduate studies.",
      "Received IDR 500,000 (approximately USD 27) in project funding to support community development initiatives.",
    ],
  },

  {
    title:
      "Top 10 Finalist | Solve for Change Grant, Singapore",

    category:
      "Social Innovation & Education Technology by Solve Education",

    announcementUrl:
      "https://www.instagram.com/p/DQ9bE3Wknms/?img_index=1",

    showAnnouncement: true,

    points: [
      "Selected as one of the top 10 finalists for the Solve for Change Grant with CANnective, representing ASEAN Youth Organization Chapter Indonesia.",
      "Developed a technology-based learning initiative leveraging Edbot.ai to empower children with cancer through life skills and character education.",
    ],
  },

  {
    title:
      "Fully Funded Recipient | Aspire Leaders x Harvard Business School Program",

    category:
      "Aspire Institute | Harvard Business School Faculty-Founded Initiative",

    announcementUrl:
      "https://drive.google.com/file/d/1JsgMg_w2B5EWORNChxg4_wSU8W_7fS48/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Selected to participate in a global leadership development program founded by Harvard Business School professors.",
      "Explored leadership, professional development, trust-building, digital transformation, artificial intelligence, and community-based problem-solving.",
    ],
  },

  {
    title:
      "Student Ambassador | Google Indonesia",

    category:
      "Artificial Intelligence & Digital Advocacy",

    announcementUrl:
      "https://drive.google.com/file/d/1PJ3UJ4vsSIuIzUDSFldR_5IK4nUJM04u/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Produced over 30 educational content pieces introducing Google Gemini to university and school students.",
      "Promoted AI literacy and awareness of practical applications of generative AI in education.",
    ],
  },

  {
    title:
      "Master of Ceremonies | ASEAN Data Science Explorers",

    category:
      "ASEAN Foundation & SAP",

    announcementUrl:
      "https://drive.google.com/file/d/1-0IhQghhFPsV1eNsTDxNWLKA3Z696e5U/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Served as Master of Ceremonies for an activity under the ASEAN Data Science Explorers initiative.",
      "Facilitated event proceedings and audience engagement within a program focused on data literacy and digital skills.",
    ],
  },

  {
    title:
      "Student Ambassador | Global Millennial Model United Nations",

    category:
      "International Youth Engagement & Diplomacy",

    announcementUrl:
      "https://drive.google.com/file/d/16lqKBQTfGSHPvRngz_V51gPb91MRCQUD/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Produced over 10 promotional and educational content pieces introducing Model United Nations programs.",
      "Promoted awareness of international diplomacy and youth participation in Model United Nations.",
    ],
  },
],

 
2026: [
  {
    title:
      "Indonesian Representative | ASEAN Youth Conversation, Debate and Quiz 2026, Pinang, Malaysia",

    category:
      "Regional Youth Leadership & ASEAN Engagement by Universiti Sains Malaysia",

    announcementUrl:
      "https://akuntansi-fe.unm.ac.id/nawrah-qanita-irfan-mahasiswa-s1-akuntansi-unm-wakili-indonesia-dalam-asean-youth-conversation-2026/",

    showAnnouncement: true,

    points: [
      "Represented ASEAN Youth Organization Chapter Indonesia at a regional youth engagement program in Malaysia.",
      "Participated in cross-cultural discussions, debates, and knowledge-sharing activities centered on ASEAN affairs.",
      "Received institutional media coverage from the Accounting Department of Universitas Negeri Makassar for representing Indonesia at the regional event.",
    ],
  },

  {
    title:
      "2nd Most Outstanding Student | Universitas Negeri Makassar",

    category:
      "Organization and Leadership Category",

    announcementUrl:
      "https://www.instagram.com/p/Dbmxi7Ogfaq/?img_index=2",

    showAnnouncement: true,

    points: [
      "Secured second place in the Organization and Leadership category of the university-level Outstanding Student Awards.",
      "Selected from a pool of applicants representing more than 10 faculties at Universitas Negeri Makassar.",
      "Received the award during Universitas Negeri Makassar's celebration of Indonesia's Independence Day.",
    ],
  },

  {
    title:
      "SGD 600 Grant Recipient | Solve for Change, Singapore",

    category:
      "Social Entrepreneurship & MSME Empowerment",

    announcementUrl:
      "https://www.instagram.com/p/DZmO3RaAbCJ/?img_index=1",

    showAnnouncement: true,

    points: [
      "Secured SGD 600 in project funding through the Solve for Change Grant for AYO Support UMKM, an initiative under ASEAN Youth Organization Chapter Indonesia.",
      "Contributed to the development of a social impact initiative aimed at empowering micro, small, and medium enterprises (MSMEs) in Indonesia.",
    ],
  },

  {
    title:
      "AI Management Competency Certification | BNSP & Bank Indonesia",

    category:
      "National Professional Competency Certification by Bank Indonesia Collaborate with BelajarLagi",

    announcementUrl:
      "https://drive.google.com/file/d/1VXFgBvZIOqC7866pY5FFkp6Bgfh_rBGq/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Obtained a nationally recognized competency certification in AI Management through Indonesia's National Professional Certification Agency (BNSP).",
      "Demonstrated competencies in AI management in accordance with the applicable professional certification standards.",
    ],
  },

  {
    title:
      "Forward Learner Graduate | McKinsey.org",

    category:
      "Professional Development & Structured Problem-Solving",

    showAnnouncement: false,

    points: [
      "Participating in McKinsey.org Forward, a ten-week global professional development program designed to build practical workplace skills.",
      "Engaging in learning modules covering structured problem-solving, impactful communication, adaptability, relationship-building, and digital and AI essentials.",
    ],
  },

  {
    title:
      "Mentee | Women@Dior & UNESCO Mentorship and Education Program",

    category:
      "Global Women's Leadership & Social Impact | Ongoing",

    announcementUrl:
      "https://drive.google.com/file/d/1C39ak8HstTv_hRuQD57Bj5EtXy7rGdtW/view?usp=drive_link",

    showAnnouncement: true,

    points: [
      "Selected as a mentee of an international mentorship and education program jointly led by Christian Dior Couture and UNESCO.",
      "Engaging in a year-long leadership development journey integrating professional mentorship and education centered on self-awareness, autonomy, creativity, inclusion, and sustainability.",
      "Participating in a program designed to empower young women as agents of social change through the Dream for Change initiative.",
    ],
  },

  {
    title:
      "Scholarship Recipient | Bank Indonesia",

    category:
      "Central Banking Education Scholarship & Leadership Development",

    announcementUrl:
      "https://www.instagram.com/p/DYTUVjQzLoO/",

    showAnnouncement: true,

    points: [
      "Selected as a recipient of Bank Indonesia's Central Banking Education Assistance Program (Bantuan Pendidikan Kebanksentralan).",
      "Appointed as a Public Relations Staff member of Generasi Baru Indonesia (GenBI), the official community of Bank Indonesia scholarship recipients.",
      "Contribute to organizational communication, public engagement, and the promotion of community development initiatives.",
    ],
  },
],

  2027: [],
};

/* ========================================
   ROLLING YEAR COUNTER
======================================== */

function RollingYear({
  year,
  previous,
}: {
  year: Year;
  previous: Year;
}) {
  const currentDigits = String(year).split("");
  const previousDigits = String(previous).split("");

  const direction =
    year >= previous ? "forward" : "backward";

  return (
    <div
      className={`na-counter na-counter-${direction}`}
      aria-label={`Selected year: ${year}`}
    >
      {currentDigits.map((digit, index) => {
        const changed =
          digit !== previousDigits[index];

        return (
          <div
            className="na-digit"
            key={index}
            aria-hidden="true"
          >
            {changed ? (
              <div
                className="na-digit-motion"
                key={`${year}-${index}`}
              >
                <span className="na-digit-old">
                  {previousDigits[index]}
                </span>

                <span className="na-digit-new">
                  {digit}
                </span>
              </div>
            ) : (
              <span className="na-digit-static">
                {digit}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ========================================
   MAIN ACHIEVEMENTS SECTION
======================================== */

export default function AchievementsSection() {
  const [selection, setSelection] = useState<{
    year: Year;
    previous: Year;
  }>({
    year: 2026,
    previous: 2026,
  });

  const [expanded, setExpanded] =
    useState<number | null>(0);

  const year = selection.year;

  function selectYear(nextYear: Year) {
    if (nextYear === year) return;

    setSelection({
      year: nextYear,
      previous: year,
    });

    setExpanded(null);
  }

  function toggleAchievement(index: number) {
    setExpanded((current) =>
      current === index ? null : index
    );
  }

  return (
    <section
      id="achievements"
      className="naw-achievements-section na-section"
      aria-labelledby="na-heading"
    >
      <h2
        className="na-heading"
        id="na-heading"
      >
        Achievements
      </h2>

      <div className="na-shell">
        <div className="na-panel">

          {/* ROLLING YEAR */}

          <div className="na-intro">
            <p className="na-eyebrow">
              the year of
            </p>

            <h3 className="na-subheading">
              growth &amp; milestones
            </h3>
          </div>

          <RollingYear
            year={year}
            previous={selection.previous}
          />

          {/* YEAR BUTTONS */}

          <div
            className="na-years"
            role="group"
            aria-label="Select achievement year"
          >
            {YEARS.map((item) => (
              <button
                type="button"
                key={item}
                className={
                  item === year
                    ? "na-year na-year-active"
                    : "na-year"
                }
                aria-pressed={item === year}
                onClick={() => selectYear(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* ACHIEVEMENT COLLECTION */}

          <div
            className="na-collection"
            key={year}
          >
            {year === 2027 ? (
              <div className="na-future">
                <span
                  className="na-future-star"
                  aria-hidden="true"
                >
                  ✦
                </span>

                <h3>
                  The best is yet to come!
                </h3>
              </div>
            ) : achievements[year].length === 0 ? (
              <div className="na-empty">
                Achievements to be added.
              </div>
            ) : (
              <div className="na-timeline">
                {achievements[year].map(
                  (achievement, index) => {
                    const isOpen =
                      expanded === index;

                    const contentId =
                      `na-content-${year}-${index}`;

                    return (
                      <article
                        key={`${year}-${index}`}
                        className={
                          isOpen
                            ? "na-entry na-entry-active"
                            : "na-entry"
                        }
                      >
                        {/* CLICKABLE BUBBLE TITLE */}

                        <button
                          type="button"
                          className="na-entry-header"
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          onClick={() =>
                            toggleAchievement(index)
                          }
                        >
                          <span>
                            {achievement.title}
                          </span>

                          <span
                            className="na-chevron"
                            aria-hidden="true"
                          />
                        </button>

                        {/* EXPANDABLE CONTENT */}

                        <div
                          id={contentId}
                          className="na-expand"
                          aria-hidden={!isOpen}
                        >
                          <div className="na-inner">
                            <div className="na-content">

                              {/* CATEGORY */}

                              <p className="na-category">
                                {achievement.category}
                              </p>

                              {/* ANNOUNCEMENT LINK */}

                              {(achievement.showAnnouncement ||
                                achievement.announcementUrl) && (
                                <ul className="na-announcement-list">
                                  <li>
                                    {achievement.announcementUrl ? (
                                      <a
                                        href={
                                          achievement.announcementUrl
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        tabIndex={
                                          isOpen ? 0 : -1
                                        }
                                      >
                                        View Certificate
                                        <span
                                          aria-hidden="true"
                                        >
                                          {" ↗"}
                                        </span>
                                      </a>
                                    ) : (
                                      <span className="na-link-placeholder">
                                        View announcement post
                                        {" ↗"}
                                      </span>
                                    )}
                                  </li>
                                </ul>
                              )}

                              {/* KEY ACHIEVEMENTS */}

                              {achievement.points.length > 0 ? (
                                <div className="na-key-section">

                                  <h4 className="na-key-title">
                                    Key Achievements
                                  </h4>

                                  <ul className="na-points">
                                    {achievement.points.map(
                                      (point, pointIndex) => (
                                        <li key={pointIndex}>
                                          {point}
                                        </li>
                                      )
                                    )}
                                  </ul>

                                </div>
                              ) : (
                                <p className="na-pending">
                                  Details to be added.
                                </p>
                              )}
                              {achievement.image && (
  <div className="na-certificate">
    <img
      src={achievement.image}
      alt={achievement.title}
      className="na-certificate-image"
      loading="lazy"
    />
  </div>
)}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  }
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
