import "./styles/WhatIDo.css";
import SectionHeader from "./SectionHeader";

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

const services: ServiceCard[] = [
  {
    id: "research",
    title: "User Research & Strategy",
    description:
      "I find out who the product is for, map their journey and spot where people get stuck, before a single screen is drawn.",
    tags: [
      "User research",
      "User journey mapping",
      "User flows",
      "Information architecture",
    ],
  },
  {
    id: "wireframing",
    title: "Wireframes & Prototypes",
    description:
      "Quick layouts settle the structure. Clickable prototypes let people try the flow, so ideas get tested before development starts.",
    tags: [
      "Wireframing",
      "Prototyping",
      "Interaction design",
      "Design thinking",
    ],
  },
  {
    id: "visual",
    title: "Visual & UI Design",
    description:
      "Clean, modern screens with a clear hierarchy and considered type and colour, so the most important thing is the easiest to see.",
    tags: [
      "Visual hierarchy",
      "Typography",
      "Color theory",
      "Responsive layouts",
    ],
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description:
      "Reusable components, styles and tokens in Figma, so teams ship faster and the product stays consistent as it grows.",
    tags: [
      "Design systems",
      "Figma components",
      "Style guides",
      "Developer handoff",
    ],
  },
];

const WhatIDo = () => {
  return (
    <section className="whatIDO section-container" id="what-i-do">
      <div className="what-box">
        <SectionHeader
          tag="SERVICES"
          title="What I Do"
        />

        <div className="what-box-in what-cards-grid">
          {/* Card 1: User research & strategy */}
          <div className="wid-card" key={services[0].id}>
            <div className="wid-card-preview wid-preview-research">
              <div className="wid-preview-glow wid-glow-purple" />
              <svg
                viewBox="0 0 280 170"
                className="wid-svg-canvas wid-canvas-research"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Purple glow wash under peak 1 */}
                  <linearGradient id="peak1-purple-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.32" />
                    <stop offset="60%" stopColor="#e9d5ff" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#f3e8ff" stopOpacity="0" />
                  </linearGradient>

                  {/* Distinct shaded blue mountain slope under peak 2 */}
                  <linearGradient id="peak2-blue-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.38" />
                    <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#dbeafe" stopOpacity="0" />
                  </linearGradient>

                  {/* Rich gradient along the main curve */}
                  <linearGradient id="research-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="30%" stopColor="#8b5cf6" />
                    <stop offset="65%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>

                  {/* Colored glow behind the curve */}
                  <linearGradient id="curve-ambient-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.7" />
                    <stop offset="50%" stopColor="#818cf8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
                  </linearGradient>

                  {/* Filter for diffuse under-line neon glow */}
                  <filter id="neon-glow" x="-20%" y="-40%" width="140%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
                  </filter>

                  {/* Drop shadow for floating tooltips */}
                  <filter id="tooltip-shadow" x="-20%" y="-20%" width="140%" height="150%">
                    <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0f172a" floodOpacity="0.08" />
                  </filter>
                </defs>

                {/* ── Shaded Mountain 1: Purple Wash Under Peak 1 ── */}
                <path
                  d="M 36 114 C 62 114, 86 68, 110 68 C 138 68, 154 104, 174 104 L 174 165 L 36 165 Z"
                  fill="url(#peak1-purple-grad)"
                  className="wid-res-area"
                />

                {/* ── Shaded Mountain 2: Blue Sloped Silhouette Under Peak 2 ── */}
                <path
                  d="M 174 104 C 194 104, 214 54, 228 48 C 244 54, 258 84, 268 116 L 268 165 L 174 165 Z"
                  fill="url(#peak2-blue-grad)"
                  className="wid-res-area-blue"
                />

                {/* ── Soft Neon Underglow for the Spline ── */}
                <path
                  d="M 36 114 C 62 114, 86 68, 110 68 C 138 68, 154 104, 174 104 C 194 104, 214 54, 228 48"
                  stroke="url(#curve-ambient-glow)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  filter="url(#neon-glow)"
                  className="wid-res-underglow"
                />

                {/* ── Main Spline Curve Line ── */}
                <path
                  d="M 36 114 C 62 114, 86 68, 110 68 C 138 68, 154 104, 174 104 C 194 104, 214 54, 228 48"
                  stroke="url(#research-curve-grad)"
                  strokeWidth="4.8"
                  strokeLinecap="round"
                  className="wid-res-path"
                />

                {/* Traveling Signal Pulse Dot */}
                <circle r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="2.2" className="wid-res-travel-dot">
                  <animateMotion
                    path="M 36 114 C 62 114, 86 68, 110 68 C 138 68, 154 104, 174 104 C 194 104, 214 54, 228 48"
                    dur="3.6s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Node 1: Leftmost */}
                <g className="wid-res-node wid-res-node-1">
                  <circle cx="36" cy="114" r="9" className="wid-res-ripple" stroke="#a855f7" />
                  <circle cx="36" cy="114" r="6.8" fill="#ffffff" stroke="#a855f7" strokeWidth="2.5" />
                  <circle cx="36" cy="114" r="3" fill="#a855f7" />
                </g>

                {/* Node 2: Peak 1 (Under Research Badge) */}
                <g className="wid-res-node wid-res-node-2">
                  <circle cx="110" cy="68" r="10" className="wid-res-ripple" stroke="#8b5cf6" />
                  <circle cx="110" cy="68" r="7.2" fill="#ffffff" stroke="#8b5cf6" strokeWidth="2.8" />
                  <circle cx="110" cy="68" r="3.2" fill="#8b5cf6" />
                </g>

                {/* Node 3: Trough */}
                <g className="wid-res-node wid-res-node-3">
                  <circle cx="174" cy="104" r="9" className="wid-res-ripple" stroke="#2563eb" />
                  <circle cx="174" cy="104" r="7" fill="#ffffff" stroke="#2563eb" strokeWidth="2.8" />
                  <circle cx="174" cy="104" r="3.2" fill="#2563eb" />
                </g>

                {/* Node 5: Highest Peak 2 (Under Insights Badge) */}
                <g className="wid-res-node wid-res-node-4">
                  {/* Outer Ambient Halo Ring */}
                  <circle cx="228" cy="48" r="13" fill="rgba(14, 165, 233, 0.08)" stroke="rgba(14, 165, 233, 0.28)" strokeWidth="1" />
                  <circle cx="228" cy="48" r="10" className="wid-res-ripple" stroke="#0ea5e9" />
                  <circle cx="228" cy="48" r="7" fill="#ffffff" stroke="#0284c7" strokeWidth="2.8" />
                  <circle cx="228" cy="48" r="3.2" fill="#0284c7" />
                </g>

                {/* ── Floating Tooltip 1: 👥 Research ── */}
                <g className="wid-res-tooltip wid-tooltip-research">
                  {/* Downward Speech Bubble Tail pointing to Node 2 */}
                  <polygon points="106,54 110,62 114,54" fill="#ffffff" filter="url(#tooltip-shadow)" />
                  {/* Bubble Pill Body */}
                  <rect
                    x="44"
                    y="24"
                    width="88"
                    height="30"
                    rx="15"
                    fill="#ffffff"
                    stroke="rgba(226, 232, 240, 0.9)"
                    strokeWidth="1"
                    filter="url(#tooltip-shadow)"
                  />
                  {/* Cover tail seam */}
                  <polygon points="105,53 110,61 115,53" fill="#ffffff" />
                  {/* 👤 Single User Icon in electric blue */}
                  <g transform="translate(56, 31)">
                    <circle cx="7" cy="4.2" r="3.2" fill="#2563eb" />
                    <path
                      d="M 1 14.5 C 1 10.6, 3.5 8.6, 7 8.6 C 10.5 8.6, 13 10.6, 13 14.5 Z"
                      fill="#2563eb"
                    />
                  </g>
                  <text
                    x="76"
                    y="43.5"
                    fill="#0f172a"
                    fontSize="11.5"
                    fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif"
                    fontWeight="700"
                    letterSpacing="-0.2"
                  >
                    Research
                  </text>
                </g>

                {/* ── Floating Tooltip 2: 📊 Insights ── */}
                <g className="wid-res-tooltip wid-tooltip-insights">
                  {/* Downward Speech Bubble Tail pointing to Node 5 */}
                  <polygon points="224,38 228,45 232,38" fill="#ffffff" filter="url(#tooltip-shadow)" />
                  {/* Bubble Pill Body */}
                  <rect
                    x="192"
                    y="10"
                    width="82"
                    height="30"
                    rx="15"
                    fill="#ffffff"
                    stroke="rgba(226, 232, 240, 0.9)"
                    strokeWidth="1"
                    filter="url(#tooltip-shadow)"
                  />
                  {/* Cover tail seam */}
                  <polygon points="223,37 228,44 233,37" fill="#ffffff" />
                  {/* 📊 Bar Chart Icon in blue */}
                  <g transform="translate(202, 17.5)">
                    <rect x="0" y="7.5" width="2.8" height="6.5" rx="1" fill="#0284c7" />
                    <rect x="4.5" y="4" width="2.8" height="10" rx="1" fill="#0284c7" />
                    <rect x="9" y="1" width="2.8" height="13" rx="1" fill="#0284c7" />
                  </g>
                  <text
                    x="220"
                    y="29.5"
                    fill="#0f172a"
                    fontSize="11.5"
                    fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif"
                    fontWeight="700"
                    letterSpacing="-0.2"
                  >
                    Insights
                  </text>
                </g>
              </svg>
            </div>

            <div className="wid-card-body">
              <h3 className="wid-card-title">{services[0].title}</h3>
              <p className="wid-card-desc">{services[0].description}</p>
              <div className="wid-card-footer">
                <div className="wid-tags">
                  {services[0].tags.map((tag) => (
                    <span key={tag} className="wid-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Wireframes & prototypes (Low-Fi Blueprint to Clickable Hi-Fi Prototype) */}
          <div className="wid-card" key={services[1].id}>
            <div className="wid-card-preview wid-preview-wireframe">
              <div className="wid-preview-glow wid-glow-pink" />
              <svg
                viewBox="0 0 340 180"
                className="wid-svg-canvas"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* ── Left Device: Blueprint Wireframe ── */}
                <g className="wid-screen-left">
                  {/* Phone Shell */}
                  <rect
                    x="30"
                    y="15"
                    width="106"
                    height="150"
                    rx="16"
                    fill="#ffffff"
                    stroke="rgba(100, 116, 139, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                    className="wid-wireframe-border"
                  />
                  {/* Dynamic Island / Notch */}
                  <rect x="68" y="22" width="30" height="6" rx="3" fill="#e2e8f0" />

                  {/* Wireframe Hero Media Box with classic UX Cross ☒ */}
                  <rect x="42" y="36" width="82" height="42" rx="6" fill="#f1f5f9" />
                  <line x1="42" y1="36" x2="124" y2="78" stroke="rgba(100, 116, 139, 0.25)" strokeWidth="1" />
                  <line x1="124" y1="36" x2="42" y2="78" stroke="rgba(100, 116, 139, 0.25)" strokeWidth="1" />

                  {/* Skeleton Text Lines */}
                  <rect x="42" y="86" width="60" height="6" rx="3" fill="#cbd5e1" />
                  <rect x="42" y="98" width="82" height="5" rx="2.5" fill="#e2e8f0" />
                  <rect x="42" y="108" width="50" height="5" rx="2.5" fill="#f1f5f9" />

                  {/* Wireframe Outline Button */}
                  <rect
                    x="42"
                    y="126"
                    width="82"
                    height="24"
                    rx="12"
                    fill="#f8fafc"
                    stroke="rgba(100, 116, 139, 0.4)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text x="83" y="141" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600">
                    Low-Fi Wireframe
                  </text>
                </g>

                {/* ── Center Connecting Stream & Flow Badge ── */}
                <g className="wid-connector-arrow">
                  <line
                    x1="144"
                    y1="90"
                    x2="190"
                    y2="90"
                    stroke="#f43f5e"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                    className="wid-arrow-dash"
                  />
                  <polygon
                    points="189,84 200,90 189,96"
                    fill="#f43f5e"
                    className="wid-arrow-head"
                  />
                  {/* Flow Pill */}
                  <rect
                    x="150"
                    y="66"
                    width="44"
                    height="16"
                    rx="8"
                    fill="rgba(244, 63, 94, 0.08)"
                    stroke="rgba(244, 63, 94, 0.3)"
                    strokeWidth="0.8"
                  />
                  <text
                    x="172"
                    y="77"
                    textAnchor="middle"
                    fill="#e11d48"
                    fontSize="8.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontWeight="600"
                  >
                    Flow →
                  </text>
                </g>

                {/* ── Right Device: Hi-Fi Clickable Prototype ── */}
                <g className="wid-screen-right">
                  {/* Phone Shell */}
                  <rect
                    x="204"
                    y="15"
                    width="106"
                    height="150"
                    rx="16"
                    fill="#ffffff"
                    stroke="rgba(31, 91, 255, 0.35)"
                    strokeWidth="1.2"
                    filter="drop-shadow(0 8px 20px rgba(15, 23, 42, 0.08))"
                    className="wid-prototype-border"
                  />
                  {/* Dynamic Island */}
                  <rect x="242" y="22" width="30" height="6" rx="3" fill="#e2e8f0" />

                  {/* Gradient Media Card */}
                  <rect
                    x="216"
                    y="36"
                    width="82"
                    height="42"
                    rx="8"
                    fill="url(#proto-hero-grad)"
                  />
                  <defs>
                    <linearGradient id="proto-hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  {/* Mini Card Content */}
                  <circle cx="232" cy="57" r="8" fill="rgba(255,255,255,0.3)" />
                  <rect x="246" y="52" width="42" height="5" rx="2.5" fill="#ffffff" />
                  <rect x="246" y="60" width="28" height="4" rx="2" fill="rgba(255,255,255,0.85)" />

                  {/* High-Fi Typography Lines */}
                  <rect x="216" y="86" width="64" height="6" rx="3" fill="#1e293b" opacity="0.85" />
                  <rect x="216" y="98" width="82" height="5" rx="2.5" fill="#64748b" opacity="0.45" />
                  <rect x="216" y="108" width="46" height="5" rx="2.5" fill="#94a3b8" opacity="0.35" />

                  {/* Interactive Primary CTA Button */}
                  <rect
                    x="216"
                    y="126"
                    width="82"
                    height="24"
                    rx="12"
                    fill="#1f5bff"
                    className="wid-proto-btn"
                  />
                  <text
                    x="257"
                    y="141"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontWeight="600"
                  >
                    Tap to Test ⚡
                  </text>

                  {/* Concentric Tap Ripple */}
                  <circle cx="282" cy="138" r="6" className="wid-click-ripple" />

                  {/* Tester Finger/Cursor */}
                  <g className="wid-proto-cursor">
                    <circle cx="282" cy="138" r="4" fill="#ffffff" stroke="#1f5bff" strokeWidth="1.5" />
                  </g>
                </g>
              </svg>
            </div>

            <div className="wid-card-body">
              <h3 className="wid-card-title">{services[1].title}</h3>
              <p className="wid-card-desc">{services[1].description}</p>
              <div className="wid-card-footer">
                <div className="wid-tags">
                  {services[1].tags.map((tag) => (
                    <span key={tag} className="wid-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Visual & UI design */}
          <div className="wid-card" key={services[2].id}>
            <div className="wid-card-preview wid-preview-visual">
              <div className="wid-preview-glow wid-glow-pink" />
              <svg
                viewBox="0 0 340 180"
                className="wid-svg-canvas wid-canvas-visual"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Sunset sky gradient for landscape art */}
                  <linearGradient id="visual-sky-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>

                  {/* 3D Blue Sphere gradient */}
                  <radialGradient id="dot-blue-3d" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="50%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                  </radialGradient>

                  {/* 3D Purple Sphere gradient */}
                  <radialGradient id="dot-purple-3d" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#d8b4fe" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#7e22ce" />
                  </radialGradient>

                  {/* 3D Pink Sphere gradient */}
                  <radialGradient id="dot-pink-3d" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#f472b6" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#be185d" />
                  </radialGradient>

                  {/* Drop shadows */}
                  <filter id="v-card-shadow" x="-15%" y="-15%" width="130%" height="135%">
                    <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.07" />
                  </filter>
                  <filter id="v-chip-shadow" x="-20%" y="-20%" width="140%" height="145%">
                    <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#0f172a" floodOpacity="0.06" />
                  </filter>
                </defs>

                {/* ── Left Column: Floating Tools ── */}
                <g className="wid-visual-left-col">
                  {/* Top Swatch Pill Card */}
                  <g className="wid-v-swatch-card">
                    <rect
                      x="56"
                      y="18"
                      width="48"
                      height="74"
                      rx="14"
                      fill="#ffffff"
                      stroke="rgba(226, 232, 240, 0.85)"
                      strokeWidth="1"
                      filter="url(#v-chip-shadow)"
                    />
                    {/* Dot 1: Blue */}
                    <circle cx="80" cy="34" r="8" fill="url(#dot-blue-3d)" className="wid-v-dot wid-v-dot-1" />
                    {/* Dot 2: Purple */}
                    <circle cx="80" cy="55" r="8" fill="url(#dot-purple-3d)" className="wid-v-dot wid-v-dot-2" />
                    {/* Dot 3: Pink */}
                    <circle cx="80" cy="76" r="8" fill="url(#dot-pink-3d)" className="wid-v-dot wid-v-dot-3" />
                  </g>

                  {/* Bottom Typography "Aa" Card */}
                  <g className="wid-v-type-card">
                    <rect
                      x="56"
                      y="100"
                      width="48"
                      height="46"
                      rx="13"
                      fill="#ffffff"
                      stroke="rgba(226, 232, 240, 0.85)"
                      strokeWidth="1"
                      filter="url(#v-chip-shadow)"
                    />
                    <text
                      x="80"
                      y="129"
                      textAnchor="middle"
                      fill="#1e293b"
                      fontSize="17"
                      fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif"
                      fontWeight="800"
                      letterSpacing="-0.5"
                    >
                      Aa
                    </text>
                  </g>
                </g>

                {/* ── Right Canvas Window: Artwork with Figma Selection & Cursor ── */}
                <g className="wid-visual-canvas-card">
                  {/* Main Canvas White Card */}
                  <rect
                    x="122"
                    y="18"
                    width="168"
                    height="128"
                    rx="18"
                    fill="#ffffff"
                    stroke="rgba(226, 232, 240, 0.9)"
                    strokeWidth="1"
                    filter="url(#v-card-shadow)"
                  />

                  {/* Resizing Artwork Selection Group */}
                  <g className="wid-v-art-selection">
                    {/* Image Thumbnail with Rounded Corners */}
                    <g clipPath="url(#v-art-clip)">
                      <clipPath id="v-art-clip">
                        <rect x="138" y="32" width="108" height="64" rx="10" />
                      </clipPath>
                      {/* Background Sky */}
                      <rect x="138" y="32" width="108" height="64" fill="url(#visual-sky-grad)" />
                      {/* Golden Sun */}
                      <circle cx="218" cy="46" r="6.5" fill="#fef08a" />
                      {/* Mountain 1: Background Peak */}
                      <polygon points="174,48 214,84 150,84" fill="#4338ca" opacity="0.8" />
                      {/* Mountain 2: Midground Peak */}
                      <polygon points="154,58 190,88 136,88" fill="#312e81" opacity="0.9" />
                      {/* Mountain 3: Foreground Slope */}
                      <polygon points="186,52 230,90 162,90" fill="#1e1b4b" />
                    </g>

                    {/* Figma Blue Bounding Box */}
                    <rect
                      x="134"
                      y="28"
                      width="116"
                      height="72"
                      rx="3"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="1.5"
                      className="wid-v-bounding-box"
                    />

                    {/* Corner Handle: Top-Left */}
                    <circle cx="134" cy="28" r="3.2" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />
                    {/* Corner Handle: Top-Right */}
                    <circle cx="250" cy="28" r="3.2" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />
                    {/* Corner Handle: Bottom-Left */}
                    <circle cx="134" cy="100" r="3.2" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />
                    {/* Corner Handle: Bottom-Right (Active Drag Point) */}
                    <circle cx="250" cy="100" r="3.2" fill="#ffffff" stroke="#2563eb" strokeWidth="1.6" />

                    {/* Mouse Cursor Pointer (Clicking on bottom-right handle) */}
                    <g className="wid-v-cursor" transform="translate(247, 97)">
                      <path
                        d="M 2 2 L 6 17 L 9.5 12.5 L 14.5 16.5 L 16.5 14.5 L 11.5 10.5 L 16 8 Z"
                        fill="#0f172a"
                        stroke="#ffffff"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>

                  {/* Below the artwork: Skeleton text placeholders */}
                  <rect x="138" y="108" width="56" height="6" rx="3" fill="#475569" opacity="0.85" />
                  <rect x="138" y="118" width="86" height="5" rx="2.5" fill="#cbd5e1" opacity="0.65" />
                </g>
              </svg>
            </div>

            <div className="wid-card-body">
              <h3 className="wid-card-title">{services[2].title}</h3>
              <p className="wid-card-desc">{services[2].description}</p>
              <div className="wid-card-footer">
                <div className="wid-tags">
                  {services[2].tags.map((tag) => (
                    <span key={tag} className="wid-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Design systems (Figma Component Kit & Living Design System) */}
          <div className="wid-card" key={services[3].id}>
            <div className="wid-card-preview wid-preview-designsys">
              <div className="wid-preview-glow wid-glow-indigo" />
              <svg
                viewBox="0 0 340 180"
                className="wid-svg-canvas"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background dot grid pattern */}
                <pattern
                  id="ds-dots"
                  x="0"
                  y="0"
                  width="18"
                  height="18"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="rgba(31, 91, 255, 0.12)" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#ds-dots)" />

                {/* Ambient glow behind window */}
                <circle cx="170" cy="90" r="70" fill="url(#ds-ambient-glow)" opacity="0.4" />
                <defs>
                  <radialGradient id="ds-ambient-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1f5bff" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#1f5bff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="btn-grad-ds" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1f5bff" />
                    <stop offset="100%" stopColor="#1646cc" />
                  </linearGradient>
                  <linearGradient id="ds-window-bg" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.99" />
                  </linearGradient>
                </defs>

                {/* ── Main Component System Window Card ── */}
                <g className="wid-ds-window">
                  {/* Window Base Container */}
                  <rect
                    x="20"
                    y="14"
                    width="300"
                    height="152"
                    rx="16"
                    fill="url(#ds-window-bg)"
                    stroke="rgba(15, 23, 42, 0.12)"
                    strokeWidth="1.2"
                    filter="drop-shadow(0 10px 24px rgba(15, 23, 42, 0.08))"
                  />

                  {/* Window Top Titlebar */}
                  <line
                    x1="20"
                    y1="38"
                    x2="320"
                    y2="38"
                    stroke="rgba(15, 23, 42, 0.08)"
                    strokeWidth="1"
                  />

                  {/* 3 macOS / Figma Control Dots */}
                  <circle cx="36" cy="26" r="3.5" fill="#f43f5e" opacity="0.9" />
                  <circle cx="48" cy="26" r="3.5" fill="#fbbf24" opacity="0.9" />
                  <circle cx="60" cy="26" r="3.5" fill="#10b981" opacity="0.9" />

                  {/* Window File Name */}
                  <text
                    x="170"
                    y="29"
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="10"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.3"
                  >
                    ❖ design-system.fig · master
                  </text>

                  {/* Version Pill */}
                  <rect
                    x="264"
                    y="20"
                    width="44"
                    height="14"
                    rx="7"
                    fill="rgba(31, 91, 255, 0.08)"
                    stroke="rgba(31, 91, 255, 0.25)"
                    strokeWidth="0.8"
                  />
                  <text
                    x="286"
                    y="30"
                    textAnchor="middle"
                    fill="#1f5bff"
                    fontSize="8.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontWeight="700"
                  >
                    v2.4
                  </text>

                  {/* ── Left Column: Primary Components ── */}
                  {/* Master Primary Button */}
                  <g className="wid-ds-btn-wrap">
                    <rect
                      x="36"
                      y="52"
                      width="124"
                      height="32"
                      rx="16"
                      fill="url(#btn-grad-ds)"
                      stroke="rgba(31, 91, 255, 0.3)"
                      strokeWidth="1"
                      className="wid-ds-main-btn"
                    />
                    <text
                      x="98"
                      y="72"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="11"
                      fontFamily="system-ui, -apple-system, sans-serif"
                      fontWeight="600"
                      letterSpacing="0.2"
                    >
                      ❖ Primary
                    </text>
                  </g>

                  {/* Input Search Field */}
                  <g className="wid-ds-input-wrap">
                    <rect
                      x="36"
                      y="94"
                      width="124"
                      height="28"
                      rx="8"
                      fill="#f8fafc"
                      stroke="rgba(15, 23, 42, 0.12)"
                      strokeWidth="1"
                      className="wid-ds-input-box"
                    />
                    {/* Search Icon */}
                    <circle
                      cx="48"
                      cy="108"
                      r="4"
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="51"
                      y1="111"
                      x2="55"
                      y2="115"
                      stroke="#64748b"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <text
                      x="62"
                      y="112"
                      fill="#64748b"
                      fontSize="9.5"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      Search tokens...
                    </text>
                    {/* Blinking Cursor */}
                    <line
                      x1="138"
                      y1="102"
                      x2="138"
                      y2="114"
                      stroke="#1f5bff"
                      strokeWidth="1.5"
                      className="wid-ds-blink-cursor"
                    />
                  </g>

                  {/* Interactive Slider Bar */}
                  <g className="wid-ds-slider-wrap">
                    {/* Background Track */}
                    <line
                      x1="36"
                      y1="138"
                      x2="160"
                      y2="138"
                      stroke="#e2e8f0"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    {/* Active Fill Line */}
                    <line
                      x1="36"
                      y1="138"
                      x2="55"
                      y2="138"
                      stroke="#1f5bff"
                      strokeWidth="4"
                      strokeLinecap="round"
                    >
                      <animate
                        attributeName="x2"
                        values="55; 125; 55"
                        dur="4s"
                        repeatCount="indefinite"
                        calcMode="spline"
                        keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                        keyTimes="0; 0.5; 1"
                      />
                    </line>
                    {/* Draggable Slider Thumb */}
                    <circle
                      cx="55"
                      cy="138"
                      r="6"
                      fill="#ffffff"
                      stroke="#1f5bff"
                      strokeWidth="2.5"
                    >
                      <animate
                        attributeName="cx"
                        values="55; 125; 55"
                        dur="4s"
                        repeatCount="indefinite"
                        calcMode="spline"
                        keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                        keyTimes="0; 0.5; 1"
                      />
                    </circle>
                  </g>

                  {/* ── Right Column: Interactive Controls & Token Swatches ── */}
                  {/* Sliding Toggle Switch */}
                  <g className="wid-ds-toggle-wrap">
                    <rect
                      x="176"
                      y="52"
                      width="52"
                      height="30"
                      rx="15"
                      fill="#1f5bff"
                      className="wid-ds-toggle-track"
                    />
                    <g className="wid-ds-toggle-thumb-wrap">
                      <circle
                        cx="214"
                        cy="67"
                        r="10.5"
                        fill="#ffffff"
                        filter="drop-shadow(0 2px 4px rgba(15, 23, 42, 0.15))"
                        className="wid-ds-toggle-thumb"
                      />
                    </g>
                    <text
                      x="238"
                      y="71"
                      fill="#475569"
                      fontSize="10"
                      fontFamily="system-ui, -apple-system, sans-serif"
                      fontWeight="600"
                    >
                      Active
                    </text>
                  </g>

                  {/* Segmented Control Pill (Light / Dark) */}
                  <g className="wid-ds-segment-wrap">
                    <rect
                      x="176"
                      y="94"
                      width="128"
                      height="26"
                      rx="13"
                      fill="#f1f5f9"
                      stroke="rgba(15, 23, 42, 0.08)"
                      strokeWidth="1"
                    />
                    {/* Active Tab Pill */}
                    <g className="wid-ds-segment-pill-wrap">
                      <rect
                        x="178"
                        y="96"
                        width="60"
                        height="22"
                        rx="11"
                        fill="#1f5bff"
                        className="wid-ds-segment-pill"
                      />
                    </g>
                    <text
                      x="208"
                      y="110"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="9.5"
                      fontFamily="system-ui, -apple-system, sans-serif"
                      fontWeight="600"
                      className="wid-ds-segment-light"
                    >
                      Light
                    </text>
                    <text
                      x="268"
                      y="110"
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="9.5"
                      fontFamily="system-ui, -apple-system, sans-serif"
                      fontWeight="600"
                      className="wid-ds-segment-dark"
                    >
                      Dark
                    </text>
                  </g>

                  {/* Living Color Tokens Row */}
                  <g className="wid-ds-tokens-shelf">
                    {/* Token 1: Blue */}
                    <circle cx="188" cy="138" r="7" fill="#1f5bff" className="wid-gem-1" />
                    {/* Token 2: Rose */}
                    <circle cx="212" cy="138" r="7" fill="#f43f5e" className="wid-gem-2" />
                    {/* Token 3: Emerald */}
                    <circle cx="236" cy="138" r="7" fill="#10b981" className="wid-gem-3" />
                    {/* Token 4: Amber */}
                    <circle cx="260" cy="138" r="7" fill="#f59e0b" className="wid-gem-4" />
                    {/* Token 5: Cyan */}
                    <circle cx="284" cy="138" r="7" fill="#06b6d4" className="wid-gem-5" />
                  </g>
                </g>

              </svg>
            </div>

            <div className="wid-card-body">
              <h3 className="wid-card-title">{services[3].title}</h3>
              <p className="wid-card-desc">{services[3].description}</p>
              <div className="wid-card-footer">
                <div className="wid-tags">
                  {services[3].tags.map((tag) => (
                    <span key={tag} className="wid-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
