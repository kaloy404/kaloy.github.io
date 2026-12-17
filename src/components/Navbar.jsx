import { useEffect, useRef, useState } from "react";

import {
  FiArrowUpRight,
  FiHome,
  FiUser,
  FiLayers,
  FiMail,
} from "react-icons/fi";

import "./Navbar.css";

const links = [
  {
    id: "home",
    label: "Home",
    icon: FiHome,
  },
  {
    id: "about",
    label: "About",
    icon: FiUser,
  },
  {
    id: "tools",
    label: "Projects",
    icon: FiLayers,
  },
  {
    id: "contact",
    label: "Contact",
    icon: FiMail,
  },
];

/* KEEP THIS FOR YOUR INTRO ANIMATION */

export function CodeIcon() {
  return (
    <span className="code-icon" aria-hidden="true">
      <span>{"</>"}</span>
    </span>
  );
}

export default function Navbar({ iconRef, wordmarkRef }) {
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [firstScroll, setFirstScroll] = useState(false);

  const [activeSection, setActiveSection] =
    useState("home");

  /* SCROLL DETECTION */

  useEffect(() => {
    let frame = 0;

    function updateNavbar() {
  setScrolled(window.scrollY > 40);

  // Trigger animation on first scroll
  if (window.scrollY > 40) {
    setFirstScroll(true);
  }

  const offset =
    headerRef.current?.offsetHeight ?? 75;

  const marker = window.scrollY + offset + 100;

  let current = "home";

  for (const { id } of links) {
    const section = document.getElementById(id);

    if (section && section.offsetTop <= marker) {
      current = id;
    }
  }

  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5
  ) {
    current = "contact";
  }

  setActiveSection(current);
}

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateNavbar);
    }

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  /* CLOSE MOBILE NAVIGATION */

  useEffect(() => {
    if (!menuOpen) return;

    function closeOutside(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    function closeOnResize() {
      setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);

    window.addEventListener("resize", closeOnResize);

    return () => {
      document.removeEventListener(
        "pointerdown",
        closeOutside
      );

      document.removeEventListener(
        "keydown",
        closeOnEscape
      );

      window.removeEventListener(
        "resize",
        closeOnResize
      );
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
   <header
  ref={headerRef}
  className={`cosmic-navbar
    ${scrolled ? "navbar-scrolled" : ""}
    ${menuOpen ? "navbar-open" : ""}
    ${firstScroll ? "first-scroll" : ""}
  `}
>

      {/* ANIMATED BORDER */}

      <div
        className="navbar-light"
        aria-hidden="true"
      />
      {/* ANIMATED BORDER */}

<div
  className="navbar-light"
  aria-hidden="true"
/>

{/* FIRST SCROLL ANIMATION */}

<div
  className="navbar-scroll-flash"
  aria-hidden="true"
/>

{/* BRAND */}

<a
  href="#home"
  className="cosmic-brand"
  onClick={closeMenu}
  aria-label="Kaloy home"
></a>

      {/* BRAND */}

      <a
        href="#home"
        className="cosmic-brand"
        onClick={closeMenu}
        aria-label="Kaloy home"
      >
        <span
          ref={iconRef}
          className="navbar-icon"
        >
          <CodeIcon />
        </span>

        <span
          ref={wordmarkRef}
          className="navbar-wordmark"
        >
          KALOY
        </span>
      </a>

      {/* NAVIGATION */}

      <nav
        id="main-navigation"
        className={`cosmic-navigation ${
          menuOpen ? "navigation-open" : ""
        }`}
        aria-label="Main navigation"
      >
        {links.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`cosmic-nav-link ${
              activeSection === id ? "active" : ""
            }`}
            aria-current={
              activeSection === id ? "location" : undefined
            }
            onClick={closeMenu}
          >
            <Icon className="navigation-icon" />

            <span>{label}</span>

            <span
              className="nav-active-dot"
              aria-hidden="true"
            />
          </a>
        ))}
      </nav>

      {/* RIGHT SIDE */}

      <div className="navbar-actions">

        <a
          href="#contact"
          className="navbar-contact-button"
          onClick={closeMenu}
        >
          <span>Let's Talk</span>
          <FiArrowUpRight />
        </a>

        {/* MOBILE MENU */}

        <button
          ref={toggleRef}
          type="button"
          className={`cosmic-toggle ${
            menuOpen ? "toggle-active" : ""
          }`}
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

      </div>

    </header>
  );
}