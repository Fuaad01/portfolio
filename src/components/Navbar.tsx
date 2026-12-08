import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

import { setSmoother, smoother } from "./utils/smoother";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();


  useEffect(() => {
    const updateScrolled = () => {
      const scrollPos =
        (smoother ? smoother.scrollTop() : 0) ||
        window.scrollY ||
        document.documentElement.scrollTop ||
        0;
      const next = scrollPos > 30;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener("scroll", updateScrolled, { passive: true });

    const smootherInstance = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 0.85,
      smoothTouch: false,
      effects: false,
      autoResize: true,
      ignoreMobileResize: true,
    });

    setSmoother(smootherInstance);

    const st = ScrollTrigger.create({
      start: "top top",
      onUpdate: (self) => {
        const next = self.scroll() > 30;
        setScrolled((prev) => (prev === next ? prev : next));
      },
    });

    smootherInstance.scrollTop(0);

    // Only pause if loading screen is active
    if (document.querySelector(".loading-screen")) {
      smootherInstance.paused(true);
    } else {
      smootherInstance.paused(false);
    }

    ScrollSmoother.refresh(true);

    const handleResize = () => {
      ScrollSmoother.refresh(true);
      updateScrolled();
    };

    window.addEventListener("resize", handleResize);

    const smoothContent = document.getElementById("smooth-content");
    let lastHeight = smoothContent?.scrollHeight || 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(() => {
        const currentHeight = smoothContent?.scrollHeight || 0;

        // Ignore small fractional changes and avoid infinite loops from pin-spacers
        if (Math.abs(currentHeight - lastHeight) > 50) {
          lastHeight = currentHeight;

          ScrollSmoother.refresh(true);
          ScrollTrigger.refresh();
        }
      }, 250);
    });

    if (smoothContent) {
      resizeObserver.observe(smoothContent);
    }

    const handleLinkClick = (e: Event) => {
      const element = e.currentTarget as HTMLAnchorElement;
      const sectionId = element.getAttribute("data-href");

      if (!sectionId) return;

      if (window.innerWidth > 1024) {
        e.preventDefault();

        if (location.pathname === "/") {
          // On homepage: smooth scroll with offset for fixed header
          smootherInstance.scrollTo(sectionId, true, "top 100px");
        } else {
          // On other page: navigate to homepage section
          navigate(`/${sectionId}`);
        }
      } else {
        // Mobile behavior
        if (location.pathname !== "/") {
          e.preventDefault();
          navigate(`/${sectionId}`);
        }
      }

      setMenuOpen(false);
    };

    const links = document.querySelectorAll(
      ".nav-links a, .mobile-menu a"
    );

    links.forEach((elem) => {
      elem.addEventListener("click", handleLinkClick);
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    updateScrolled();

    return () => {
      st.kill();

      smootherInstance.kill();

      resizeObserver.disconnect();
      clearTimeout(resizeTimer);

      window.removeEventListener("scroll", updateScrolled);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);

      links.forEach((link) => {
        link.removeEventListener("click", handleLinkClick);
      });
    };
  }, [location.pathname, navigate]);










  return (
    <>
      <div className={`header ${scrolled ? "header-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
        <Link to="/" className="navbar-logo">
          <img
            src="/images/logo-black.png"
            alt="Fuaad Studio"
            className="logo-img"
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="nav-links">
          <li>
            <a data-href="#about" href="#about">
              About
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              Work
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              Contact
            </a>
          </li>
        </ul>

        {/* Right CTA button: Ask AI Assistant */}
        {/* <button
          type="button"
          onClick={handleOpenAiChat}
          className="navbar-cta-btn navbar-ai-btn"
          aria-label="Ask AI Assistant"
        >
          <span className="navbar-ai-avatar-wrap" aria-hidden="true">
            <img
              src="/images/ai-chat-user.png"
              alt=""
              className="navbar-ai-avatar-img"
            />
            <span className="navbar-ai-badge">

            </span>
          </span>
          <span>Ask AI</span>
        </button> */}


        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile backdrop overlay to close on outside tap */}
      {menuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile dropdown menu — always rendered, animated via .open class */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""} ${scrolled ? "mobile-scrolled" : ""}`}>
        <a data-href="#about" href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a data-href="#work" href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a data-href="#contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>
    </>
  );
};

export default Navbar;
