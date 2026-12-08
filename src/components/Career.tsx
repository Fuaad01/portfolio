import "./styles/Career.css";
import { FaBriefcase } from "react-icons/fa";
import {
  FiLayout,
  FiUsers,
  FiFigma,
  FiSearch,
  FiColumns,
  FiPlay,
} from "react-icons/fi";
import SectionHeader from "./SectionHeader";

interface ExperienceBullet {
  bold: string;
  text: string;
}

const experienceBullets: ExperienceBullet[] = [
  {
    bold: "Designed UX/UI",
    text: "for web and mobile products, from requirements and user flows to high-fidelity Figma designs and developer handoff.",
  },
  {
    bold: "Simplified complex user flows",
    text: "and restructured outdated experiences so they’re easier to understand and use.",
  },
  {
    bold: "Turned complex requirements",
    text: "into clear interfaces and interactive Figma prototypes, gathering early stakeholder feedback to reduce rework.",
  },
  {
    bold: "Redesigned and modernized UI",
    text: "across web and mobile, keeping it consistent and responsive across screens.",
  },
  {
    bold: "Built reusable Figma components",
    text: "to keep the UI consistent and speed up design work.",
  },
  {
    bold: "Collaborated with developers",
    text: "and stakeholders in Agile sprints to deliver user-centered, developer-ready designs.",
  },
];

const skillTags = [
  { label: "UI Design", icon: FiLayout },
  { label: "UX Design", icon: FiUsers },
  { label: "Figma", icon: FiFigma },
  { label: "UX Research", icon: FiSearch },
  { label: "Wireframing", icon: FiColumns },
  { label: "Prototyping", icon: FiPlay },
];

const Career = () => {
  return (
    <div className="experience-section section-container" id="experience">
      <div className="experience-container">
        <SectionHeader tag="CAREER" title="Experience" />

        <div className="experience-list">
          <div className="experience-item">
            {/* Header: Company, Role, Date */}
            <div className="experience-header">
              <div className="experience-logo">
                <FaBriefcase />
              </div>
              <div className="experience-info">
                <h3 className="company-name">IBaseIT</h3>
                <div className="role-date-container">
                  <h4 className="experience-role">UX/UI Designer</h4>
                </div>
              </div>
              <div className="experience-date-pill">
                <span>Nov 2022 - Jan 2026</span>
              </div>
            </div>

            {/* Main Content: Bullets on Left + Vector UI Illustration on Right */}
            <div className="experience-body">
              {/* Left Column: Bullet List */}
              <div className="experience-bullets-col">
                <ul className="exp-bullets-list">
                  {experienceBullets.map((item, index) => (
                    <li key={index} className="exp-bullet-item">
                      <span className="exp-check-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="exp-check-svg"
                        >
                          <circle cx="10" cy="10" r="10" fill="#2563eb" />
                          <path
                            d="M6 10.2L8.7 13L14 7.5"
                            stroke="#ffffff"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="exp-bullet-text">
                        <strong>{item.bold}</strong> {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Custom Animated Design Illustration */}
              <div className="experience-illustration-col">
                <div className="exp-illustration-wrapper">
                  <svg
                    viewBox="0 0 340 230"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="exp-illustration-svg"
                  >
                    <defs>
                      {/* Ambient soft purple/blue aura */}
                      <radialGradient
                        id="exp-aura-grad"
                        cx="50%"
                        cy="50%"
                        r="50%"
                        fx="50%"
                        fy="50%"
                      >
                        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.28" />
                        <stop offset="45%" stopColor="#93c5fd" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                      </radialGradient>

                      {/* Phone sky gradient */}
                      <linearGradient
                        id="exp-phone-sky"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>

                      {/* Drop shadows */}
                      <filter
                        id="exp-desktop-shadow"
                        x="-10%"
                        y="-10%"
                        width="125%"
                        height="125%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="10"
                          stdDeviation="12"
                          floodColor="#1e3a8a"
                          floodOpacity="0.1"
                        />
                      </filter>

                      <filter
                        id="exp-phone-shadow"
                        x="-20%"
                        y="-10%"
                        width="145%"
                        height="130%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="12"
                          stdDeviation="10"
                          floodColor="#1e3a8a"
                          floodOpacity="0.16"
                        />
                      </filter>
                    </defs>

                    {/* Ambient Glow */}
                    <circle
                      cx="220"
                      cy="115"
                      r="105"
                      fill="url(#exp-aura-grad)"
                      className="exp-svg-aura"
                    />

                    {/* Sparkle burst lines near top right of desktop */}
                    <g className="exp-svg-sparkles">
                      <line
                        x1="282"
                        y1="34"
                        x2="289"
                        y2="25"
                        stroke="#2563eb"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="295"
                        y1="43"
                        x2="306"
                        y2="41"
                        stroke="#2563eb"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="288"
                        y1="52"
                        x2="298"
                        y2="57"
                        stroke="#2563eb"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                    </g>

                    {/* Desktop Browser Wireframe Card */}
                    <g className="exp-svg-desktop" filter="url(#exp-desktop-shadow)">
                      {/* Window Card Outer Body */}
                      <rect
                        x="105"
                        y="42"
                        width="180"
                        height="128"
                        rx="14"
                        fill="#ffffff"
                        stroke="rgba(226, 232, 240, 0.95)"
                        strokeWidth="1.2"
                      />

                      {/* Header Titlebar in Electric Blue */}
                      <path
                        d="M 105 56 A 14 14 0 0 1 119 42 L 271 42 A 14 14 0 0 1 285 56 L 285 66 L 105 66 Z"
                        fill="#2563eb"
                      />

                      {/* 3 Window Control Dots */}
                      <circle cx="119" cy="54" r="2.4" fill="#ffffff" />
                      <circle cx="127" cy="54" r="2.4" fill="#ffffff" />
                      <circle cx="135" cy="54" r="2.4" fill="#ffffff" />
                      <circle
                        cx="271"
                        cy="54"
                        r="2.4"
                        fill="rgba(255, 255, 255, 0.65)"
                      />

                      {/* Left: Wireframe Image Placeholder with X */}
                      <rect
                        x="120"
                        y="78"
                        width="58"
                        height="50"
                        rx="6"
                        fill="#f8fafc"
                        stroke="#cbd5e1"
                        strokeWidth="1.2"
                      />
                      <line
                        x1="120"
                        y1="78"
                        x2="178"
                        y2="128"
                        stroke="#cbd5e1"
                        strokeWidth="1"
                      />
                      <line
                        x1="178"
                        y1="78"
                        x2="120"
                        y2="128"
                        stroke="#cbd5e1"
                        strokeWidth="1"
                      />

                      {/* Right: Skeleton Text Lines */}
                      <rect
                        x="188"
                        y="82"
                        width="64"
                        height="7.5"
                        rx="3.75"
                        fill="#475569"
                      />
                      <rect
                        x="188"
                        y="95"
                        width="50"
                        height="5.5"
                        rx="2.75"
                        fill="#94a3b8"
                      />
                      <rect
                        x="188"
                        y="106"
                        width="58"
                        height="5.5"
                        rx="2.75"
                        fill="#cbd5e1"
                      />
                      <rect
                        x="188"
                        y="117"
                        width="42"
                        height="5.5"
                        rx="2.75"
                        fill="#e2e8f0"
                      />

                      {/* Mouse Click Cursor pointing at bottom-right */}
                      <g
                        transform="translate(266, 144)"
                        className="exp-svg-cursor"
                      >
                        <path
                          d="M 0 0 L 0 20 L 5.5 14.5 L 11 23.5 L 14.5 21.5 L 9 12.5 L 15.5 12 Z"
                          fill="#1e293b"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </g>
                    </g>

                    {/* Overlapping Mobile Phone Mockup */}
                    <g
                      className="exp-svg-mobile"
                      filter="url(#exp-phone-shadow)"
                      transform="translate(42, 68) rotate(-8)"
                    >
                      {/* Extruded 3D Blue Base */}
                      <rect
                        x="3"
                        y="4"
                        width="76"
                        height="138"
                        rx="16"
                        fill="#1d4ed8"
                      />

                      {/* Main Phone Chassis */}
                      <rect
                        x="0"
                        y="0"
                        width="76"
                        height="136"
                        rx="16"
                        fill="#2563eb"
                        stroke="#60a5fa"
                        strokeWidth="1"
                      />

                      {/* Screen Display */}
                      <rect
                        x="4.5"
                        y="5.5"
                        width="67"
                        height="125"
                        rx="12"
                        fill="#ffffff"
                      />

                      {/* Speaker Notch */}
                      <rect
                        x="28"
                        y="10"
                        width="20"
                        height="2.8"
                        rx="1.4"
                        fill="#cbd5e1"
                      />

                      {/* Phone Screen: Landscape Photo Card */}
                      <rect
                        x="9.5"
                        y="18"
                        width="57"
                        height="48"
                        rx="7"
                        fill="url(#exp-phone-sky)"
                      />
                      {/* Sun */}
                      <circle cx="51" cy="30" r="4.2" fill="#fef08a" />
                      {/* Back Mountain */}
                      <path
                        d="M 9.5 56 L 25 38 L 41 53 L 53 43 L 66.5 58 L 66.5 66 L 9.5 66 Z"
                        fill="#1e40af"
                        opacity="0.85"
                      />
                      {/* Front Mountain */}
                      <path
                        d="M 17 58 L 29 45 L 43 58 L 56 47 L 66.5 58 L 66.5 66 L 17 66 Z"
                        fill="#2563eb"
                        opacity="0.95"
                      />

                      {/* Skeleton Lines Below Photo Card */}
                      <rect
                        x="12"
                        y="76"
                        width="52"
                        height="5.5"
                        rx="2.75"
                        fill="#94a3b8"
                      />
                      <rect
                        x="12"
                        y="87"
                        width="42"
                        height="5"
                        rx="2.5"
                        fill="#cbd5e1"
                      />
                      <rect
                        x="12"
                        y="97"
                        width="30"
                        height="5"
                        rx="2.5"
                        fill="#e2e8f0"
                      />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom Row: Skill Tags with Icons */}
            <div className="experience-tags-container">
              <div className="experience-tags">
                {skillTags.map((tag, idx) => {
                  const Icon = tag.icon;
                  return (
                    <span key={idx} className="experience-tag">
                      <Icon className="exp-tag-icon" aria-hidden="true" />
                      <span className="exp-tag-label">{tag.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
