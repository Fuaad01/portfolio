import "./styles/About.css";
import SectionHeader from "./SectionHeader";

type SkillStyle = "typo-bold" | "typo-syne" | "typo-serif";

interface SkillItem {
  label: string;
  variant: SkillStyle;
}

const toolkitRow1: SkillItem[] = [
  { label: "Figma", variant: "typo-bold" },
  { label: "User Research", variant: "typo-serif" },
  { label: "User Flows", variant: "typo-syne" },
  { label: "User Journey Mapping", variant: "typo-bold" },
  { label: "Wireframing", variant: "typo-serif" },
  { label: "Prototyping", variant: "typo-syne" },
  { label: "Usability Testing", variant: "typo-bold" },
  { label: "Information Architecture", variant: "typo-serif" },
];

const toolkitRow2: SkillItem[] = [
  { label: "Responsive Design", variant: "typo-syne" },
  { label: "Design Systems", variant: "typo-serif" },
  { label: "Visual Hierarchy", variant: "typo-bold" },
  { label: "Interaction Design", variant: "typo-syne" },
  { label: "Design Thinking", variant: "typo-serif" },
  { label: "Color Theory", variant: "typo-bold" },
  { label: "Typography", variant: "typo-syne" },
  { label: "UI Design", variant: "typo-serif" },
];

const doubleToolkitRow1 = [...toolkitRow1, ...toolkitRow1];
const doubleToolkitRow2 = [...toolkitRow2, ...toolkitRow2];

const About = () => {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-box">
        <SectionHeader
          tag="ABOUT"
          title="A Little About Me"
        />
        <div className="about-bento-grid">
          {/* ════════════════════ ROW 1 (TOP) ════════════════════ */}
          <div className="bento-row bento-row-top">
            {/* Card 1: WHO I AM */}
            <div className="bento-card bento-card-whoiam">
              <div className="bento-card-tag">WHO I AM</div>
              <h3 className="whoiam-headline">
                I'm Mohammed Fuaaduddin a UX/UI & Product Designer crafting user-centered digital experiences that are simple, useful, and impactful.
              </h3>
              <div className="whoiam-body">
                <p>
                  I turn complex problems into clear, intuitive, and delightful interfaces through user research, UX strategy, information architecture, wireframing, prototyping, and visual design.
                </p>
                <p>
                  I focus on creating products that balance user needs, business goals, and aesthetic quality.
                </p>
              </div>
            </div>

            {/* Card 2: PROFILE PHOTO (Middle column) */}
            <div className="bento-card bento-card-photo">
              <img
                src="/images/my-profile-1.png"
                alt="Fuaad - UX/UI and Product Designer"
                className="bento-photo-img"
              />
            </div>

            {/* Column: Right Stack — 3+ experience on top, location below */}
            <div className="bento-col-right-top">
              {/* Card 3: 3+ EXPERIENCE */}
              <div className="bento-card bento-card-stat-exp">
                <div className="stat-exp-header">
                  <div className="stat-exp-badge-num">3+</div>
                  <div className="stat-exp-title">
                    <span>Years of</span>
                    <span>Design Experience</span>
                  </div>
                </div>
                <p className="stat-exp-desc">
                  Designing intuitive and impactful digital products.
                </p>
              </div>

              {/* Card 4: LOCATION */}
              <div className="bento-card bento-card-location">
                <div className="bento-card-tag">LOCATION</div>
                <div className="location-card-body">
                  <div className="location-info">
                    <h4 className="location-city-name">Bidar, Karnataka</h4>
                    <p className="location-subtext">
                      Open to relocation &amp; remote
                    </p>
                  </div>
                  <div
                    className="location-radar-indicator"
                    title="Active in Bidar, Karnataka"
                  >
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ════════════════════ ROW 2 (BOTTOM) ════════════════════ */}
          <div className="bento-row bento-row-bottom">
            {/* Card 4: EXPERIENCE */}
            <div className="bento-card bento-card-experience">
              <div className="bento-card-tag">EXPERIENCE</div>
              <div className="bottom-card-body">
                <h4 className="bottom-card-title">UX/UI Designer</h4>
                <p className="bottom-card-subtitle">IBaseIT, Hyderabad</p>
              </div>
              <div className="bottom-card-footer">
                <span className="bento-pill bento-date-pill">
                  Nov 2022 - Jan 2026
                </span>
              </div>
            </div>

            {/* Card 5: EDUCATION */}
            <div className="bento-card bento-card-education">
              <div className="bento-card-tag">EDUCATION</div>
              <div className="bottom-card-body">
                <h4 className="bottom-card-title">
                  BE, Computer Science and Engineering
                </h4>
                <p className="bottom-card-subtitle">
                  Guru Nanak Dev Engineering College, Bidar
                </p>
              </div>
              <div className="bottom-card-footer">
                <span className="bento-pill bento-date-pill">2017 - 2021</span>
              </div>
            </div>

            {/* Card 6: TOOLKIT */}
            <div className="bento-card bento-card-toolkit">
              <div className="bento-card-tag">SKILLS</div>
              <div className="toolkit-marquee-wrap">
                {/* Row 1: Scrolling Left */}
                <div className="toolkit-row">
                  <div className="toolkit-track track-left">
                    {doubleToolkitRow1.map((tool, idx) => (
                      <span
                        key={`r1-${idx}`}
                        className={`bento-pill toolkit-pill ${tool.variant}`}
                      >
                        {tool.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Row 2: Scrolling Right */}
                <div className="toolkit-row">
                  <div className="toolkit-track track-right">
                    {doubleToolkitRow2.map((tool, idx) => (
                      <span
                        key={`r2-${idx}`}
                        className={`bento-pill toolkit-pill ${tool.variant}`}
                      >
                        {tool.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
