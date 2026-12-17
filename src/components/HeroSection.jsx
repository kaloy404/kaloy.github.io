import {
  SiReact,
  SiVite,
  SiJavascript,
  SiMysql,
  SiCodeigniter,
} from "react-icons/si";

import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiArrowDown,
} from "react-icons/fi";

import "../HeroSection.css";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const technologies = [
  {
    name: "React.js",
    icon: SiReact,
    color: "#61DAFB",
    delay: "0s",
  },
  {
    name: "Vite",
    icon: SiVite,
    color: "#BC8CFF",
    delay: "-8s",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    delay: "-16s",
  },
  {
    name: "CodeIgniter",
    icon: SiCodeigniter,
    color: "#FF6542",
    delay: "-24s",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#56BCEB",
    delay: "-32s",
  },
];

// Deterministic star positions prevent flickering on re-render.

const stars = Array.from({ length: 85 }, (_, index) => ({
  id: index,
  left: (index * 37.73) % 100,
  top: (index * 61.37) % 100,
  size: (index % 3) + 1,
  delay: -(index % 9),
  duration: 3 + (index % 5),
}));

export default function HeroSection() {
  return (
    <section className="cosmic-hero" id="home">

      {/* BACKGROUND */}

      <div className="cosmic-background" aria-hidden="true">
        <div className="cosmic-grid" />

        <div className="ambient-light light-one" />
        <div className="ambient-light light-two" />

        {stars.map((star) => (
          <span
            key={star.id}
            className="cosmic-star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      {/* MAIN CONTENT */}

      <div className="cosmic-content">

        <div className="hero-status">
          <span className="status-indicator" />
          Available for opportunities
        </div>

        {/* PORTRAIT AND ORBIT */}

        <div className="orbit-universe">

          <div className="energy-beam" />

          <div className="portrait-aura" />

          <div className="energy-core" />

          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-ring ring-three" />

          <div className="portrait-wrapper">
            <img
              src={asset("img/kaloy.svg")}
              alt="John Carl Monacillo"
              className="cosmic-portrait"
              fetchPriority="high"
            />
          </div>

          {/* FLOATING TECHNOLOGIES */}

          <ul
            className="technology-orbit"
            aria-label="Technologies I use"
          >
            {technologies.map(
              ({ name, icon: Icon, color, delay }) => (
                <li
                  className="orbit-item"
                  key={name}
                  style={{
                    "--icon-color": color,
                    "--orbit-delay": delay,
                  }}
                  title={name}
                >
                  <div className="technology-icon">
                    <Icon aria-hidden="true" />
                  </div>

                  <span className="technology-label">
                    {name}
                  </span>
                </li>
              )
            )}
          </ul>

          <div className="orbit-floor" />

        </div>

        {/* HERO TEXT */}

        <div className="cosmic-introduction">

          <p className="cosmic-eyebrow">
            HELLO, I'M
          </p>

          <h1>
            John Carl <span>Monacillo.</span>
          </h1>

          <div className="cosmic-role">
            <span className="role-line" />

            <p>Full Stack Developer</p>

            <span className="role-line" />
          </div>

          <p className="cosmic-description">
            A BSIT student building web applications,
            exploring new technologies, and turning ideas
            into digital experiences.
          </p>

          {/* ACTION BUTTONS */}

          <div className="cosmic-actions">

            <a
              href="#tools"
              className="cosmic-button cosmic-primary"
            >
              View Projects
              <FiArrowUpRight />
            </a>

            <a
              href={asset("files/John-Carl-Monacillo-Resume.pdf")}
              className="cosmic-button cosmic-secondary"
              download="John-Carl-Monacillo-Resume.pdf"
            >
              <FiDownload />
              Resume
            </a>

            <a
              href="https://github.com/kaloy404"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-github"
              aria-label="Visit my GitHub profile"
            >
              <FiGithub />
            </a>

          </div>

        </div>

      </div>

      <a
        href="#about"
        className="cosmic-scroll"
        aria-label="Scroll to About"
      >
        <FiArrowDown />
      </a>

    </section>
  );
}