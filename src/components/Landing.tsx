
import type { MouseEvent } from "react";

import "./styles/Landing.css";
import { smoother } from "./utils/smoother";

import { FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Landing = () => {
  // Smooth scroll navigation
  const handleScrollToSection = (
    e: MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();

    if (targetId === "#landingDiv") {
      if (smoother) {
        smoother.scrollTo(0, true);
      } else {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
      return;
    }

    if (smoother) {
      smoother.scrollTo(targetId, true, "top 100px");
    } else {
      const element = document.querySelector(targetId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
        });
      } else {
        window.location.hash = targetId;
      }
    }
  };

  return (
    <div
      className="hero-card-wrapper hero-background"
      id="landingDiv"
    >
      {/* Background Typography */}

      <div className="hero-blue-card">

        {/* Background Effects */}
        <div className="fluted" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />

        {/* Main Hero Layout */}
        <div className="hero-main-layout hero-centered-layout">

          {/* Top Badge */}
          {/* <div className="hero-top-badge">
            <span className="hero-badge-icon">👋</span>
            <span className="hero-badge-text">
              Hi, I am Fuaad
            </span>
          </div> */}

          {/* Top Eyebrow: — UX/UI & PRODUCT DESIGN — */}
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span className="hero-eyebrow-text">UX/UI &amp; PRODUCT DESIGNER</span>
            <span className="hero-eyebrow-line" aria-hidden="true" />
          </div>

          {/* Hero Headline Stage */}
          <div className="hero-headline-stage">

            {/* Hero Headline - Centered 3-Row Lockup */}
            <h1 className="hero-editorial-headline" aria-label="DESIGNING DIGITAL EXPERIENCES">

              {/* Row 1: DESIGNING */}
              <div className="editorial-row editorial-row-1">
                <span className="editorial-serif-word">DESIGNING</span>
              </div>

              {/* Row 2: Digital */}
              <div className="editorial-row editorial-row-2">
                <span className="editorial-serif-italic-word">Digital</span>
              </div>

              {/* Row 3: EXPERIENCES */}
              <div className="editorial-row editorial-row-3">
                <span className="editorial-serif-word">EXPERIENCES</span>
              </div>

            </h1>

          </div>

          {/* Bottom Bar */}
          <div className="hero-bottom-bar">

            {/* CTA Buttons */}
            <div className="hero-cta-group">

              <a
                href="#work"
                className="hero-btn-primary"
                onClick={(e) => handleScrollToSection(e, "#work")}
              >
                <span>View Projects</span>
              </a>

              <a
                href="/resume/Fuaaduddin_UXUI_Designer_Resume.pdf?v=20261022"
                download="Fuaaduddin_UXUI_Designer_Resume.pdf"
                className="hero-btn-secondary"
                aria-label="Download Resume"
              >
                <span>Resume</span>
              </a>

            </div>

            {/* Social Links */}
            <div className="hero-social-row">

              <a
                href="https://www.linkedin.com/in/fuaaduddin/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-circle"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://www.instagram.com/mohammed_fuaaduddin/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-circle"
                aria-label="Instagram"
              >
                <RiInstagramFill />
              </a>

              <a
                href="mailto:fuaaduddin15@gmail.com"
                className="hero-social-circle"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Landing;
