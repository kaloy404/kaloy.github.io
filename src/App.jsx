import { useCallback, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import IntroAnimation from "./components/IntroAnimation";
import HeroSection from "./components/HeroSection";
import useScrollReveal from "./hooks/useScrollReveal";
import "./ScrollReveal.css";
import "./Contact.css";

import {
  SiReact,
  SiVite,
  SiJavascript,
  SiMysql,
  SiCodeigniter,
  SiPhp,
  SiGit,
  SiGithub,
  SiN8N,
} from "react-icons/si";

import {
  FiArrowUpRight,
  FiArrowRight,
  FiCode,
  FiDatabase,
  FiCpu,
  FiAward,
  FiBookOpen,
  FiMapPin,
  FiGithub,
  FiLayers,
  FiTerminal,
  FiCheck,
  FiX,
  FiTool,
  FiLoader,
  FiClock,
  FiMail,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiCopy,
  FiInstagram,
  FiFacebook,
  FiZap,
} from "react-icons/fi";

import "./AboutProjects.css";



const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const expertise = [
  {
    icon: FiCode,
    title: "Frontend Development",
    description:
      "Building responsive and intuitive interfaces with React, JavaScript, and modern CSS.",
  },
  {
    icon: FiDatabase,
    title: "Backend Development",
    description:
      "Developing REST APIs, managing relational databases, and implementing application logic.",
  },
  {
    icon: FiCpu,
    title: "AI & Automation",
    description:
      "Integrating AI services and automated workflows to simplify repetitive tasks.",
  },
];

const developmentStack = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "Vite",
    icon: SiVite,
    color: "#BD87FF",
  },
  {
    name: "PHP",
    icon: SiPhp,
    color: "#9999FF",
  },
  {
    name: "CodeIgniter",
    icon: SiCodeigniter,
    color: "#FF6542",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#59B9EF",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#FFFFFF",
  },
  {
    name: "n8n",
    icon: SiN8N,
    color: "#FF6D80",
  },
];

const projects = [
  {
    id: "01",
    name: "KITAKIT",
    category: "Event Management System",
    type: "Hackathon Project",
    image: "kitakit.png",
    featured: true,
    inDevelopment: false,
    color: "#A66AFF",

    description:
      "An event management platform that brings registration, attendance tracking, and post-event activities into one centralized workspace.",

    overview:
      "KITAKIT helps organizers manage the entire event lifecycle. Participants register through a public link or QR code and receive a digital event pass. Organizers can monitor attendance, manage attendees, and prepare promotional content through an integrated dashboard.",

    features: [
      "QR-based registration and digital event passes",
      "Self-service attendance kiosk",
      "AI-assisted social media caption generation",
      "Gmail and Facebook Page integration",
      "Attendance reporting and Excel export",
    ],

    technologies: [
      "React",
      "Vite",
      "CodeIgniter 4",
      "MySQL",
      "Gemini API",
      "n8n",
    ],

    github: "https://github.com/kaloy404/KITAKIT",
    demo: "https://kitakit.vercel.app",
  },

  {
    id: "02",
    name: "UV Scholarship Hub",
    category: "Scholarship Management System",
    type: "Capstone Project",
    image: null,
    featured: false,
    inDevelopment: true,
    color: "#55DCAC",

    description:
      "A centralized scholarship platform designed to help students discover opportunities based on their academic and personal qualifications.",

    overview:
      "Developed as a capstone project for the University of the Visayas – Main Campus, the system aims to simplify scholarship discovery, applications, renewal, assessment, and approval through a unified platform.",

    features: [
      "Rule-based scholarship matching",
      "Centralized scholarship listings",
      "Online application and renewal workflows",
      "Student and provider dashboards",
      "Scholarship assessment and approval",
    ],

    technologies: [
      "React",
      "Vite",
      "CodeIgniter 4",
      "MySQL",
    ],

    github: "",
    demo: "",
  },

  {
    id: "03",
    name: "ANYAG",
    category: "Pageant Tabulation System",
    type: "Community Project",
    image: null,
    featured: false,
    inDevelopment: true,
    color: "#F1C575",

    description:
      "A digital judging and tabulation system designed to streamline candidate scoring and consolidate results during a pageant.",

    overview:
      "ANYAG provides separate interfaces for judges and operators. Judges submit scores based on predefined criteria while operators monitor submissions and consolidated rankings.",

    features: [
      "Individual judge accounts",
      "Category-based scoring sheets",
      "Candidate management",
      "Consolidated leaderboard",
      "Controlled score sheet reopening",
    ],

    technologies: [
      "React",
      "Vite",
      "CodeIgniter 4",
      "MySQL",
    ],

    github: "",
    demo: "",
  },
];

function AboutSection() {
  return (
    <section className="future-about" id="about">

      <div className="future-container">

        {/* SECTION HEADER */}

        <div className="future-heading" data-reveal="up">

          <div className="section-index">
            <span>01</span>
            <div />
            ABOUT ME
          </div>

          <h2>
            Behind the <span>Code.</span>
          </h2>

          <p>
            A little about my background, interests,
            and approach to development.
          </p>

        </div>

        {/* ABOUT CONTENT */}

        <div className="about-layout">

          {/* LEFT SIDE */}

          <div className="about-story" data-reveal="left">

            <h3>
              I'm John Carl,
              <br />
              <span>a developer in the making.</span>
            </h3>

            <p>
              I'm a fourth-year Bachelor of Science in
              Information Technology student at the
              <strong> University of the Visayas – Main
              Campus</strong>, based in Cebu, Philippines.
            </p>

            <p>
              I enjoy building full-stack web applications
              that solve everyday problems. My experience
              ranges from designing responsive interfaces
              to developing backend services, managing
              databases, and integrating third-party APIs.
            </p>

            <p>
              I'm particularly interested in AI integration,
              workflow automation, and creating digital
              experiences that make complex processes
              easier for people.
            </p>

            <p>
              I'm currently seeking an internship where
              I can contribute to real-world projects,
              collaborate with experienced developers,
              and strengthen my software development skills.
            </p>

            {/* PERSONAL INFO */}

            <div className="about-information">

              <div>
                <FiMapPin />
                <span>Cebu, Philippines</span>
              </div>

              <div>
                <FiBookOpen />
                <span>BS Information Technology</span>
              </div>

              <div>
                <FiAward />
                <span>4× Dean's Lister</span>
              </div>

            </div>

            <a
              href="#contact"
              className="about-contact-link"
            >
              Let's connect
              <FiArrowUpRight />
            </a>

          </div>

          {/* RIGHT SIDE - CODE EDITOR */}

          <div className="developer-panel reveal-delay-2"  data-reveal="right">

            <div className="developer-glow" />

            <div className="developer-window">

              <div className="window-header">

                <div className="window-controls">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="window-filename">
                  <FiTerminal />
                  developer.js
                </div>

                <FiCode className="window-code-icon" />

              </div>

              <div className="window-body">

                <div className="code-row">
                  <span className="line-number">01</span>
                  <code>
                    <span className="syntax-purple">
                      const
                    </span>
                    {" "}
                    <span className="syntax-blue">
                      developer
                    </span>
                    {" = {"}
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">02</span>
                  <code className="code-indent">
                    name:{" "}
                    <span className="syntax-green">
                      "John Carl Monacillo"
                    </span>,
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">03</span>
                  <code className="code-indent">
                    alias:{" "}
                    <span className="syntax-green">
                      "Kaloy"
                    </span>,
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">04</span>
                  <code className="code-indent">
                    role:{" "}
                    <span className="syntax-green">
                      "Full Stack Developer"
                    </span>,
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">05</span>
                  <code className="code-indent">
                    location:{" "}
                    <span className="syntax-green">
                      "Cebu, PH"
                    </span>,
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">06</span>
                  <code className="code-indent">
                    interests: [
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">07</span>
                  <code className="code-indent-double">
                    <span className="syntax-green">
                      "Web Development"
                    </span>,
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">08</span>
                  <code className="code-indent-double">
                    <span className="syntax-green">
                      "AI & Automation"
                    </span>
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">09</span>
                  <code className="code-indent">
                    ],
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">10</span>
                  <code className="code-indent">
                    openToWork:{" "}
                    <span className="syntax-orange">
                      true
                    </span>
                  </code>
                </div>

                <div className="code-row">
                  <span className="line-number">11</span>

                  <code>
                    {"};"}
                    <span className="code-cursor" />
                  </code>
                </div>

              </div>

              <div className="window-footer">

                <span>
                  <span className="editor-status" />
                  Available for internship
                </span>

                <span>JavaScript</span>

              </div>

            </div>

          </div>

        </div>

        {/* EXPERTISE */}

        <div className="expertise-grid">

  {expertise.map(
    ({ icon: Icon, title, description }, index) => (
      <article
        className="expertise-card"
        key={title}
        data-reveal="up"
        style={{
          "--reveal-delay": `${index * 150}ms`,
        }}
      >
        <div className="expertise-icon">
          <Icon />
        </div>

        <h3>{title}</h3>

        <p>{description}</p>
      </article>
    )
  )}

</div>

        {/* TECH STACK */}

        <div className="development-stack">

          <div className="stack-heading" data-reveal="up">
  <span />
  <h3>Technologies I Work With</h3>
  <span />
</div>

<div className="stack-items">

  {developmentStack.map(
    ({ name, icon: Icon, color }, index) => (
      <div
        className="stack-item"
        key={name}
        data-reveal="zoom"
        style={{
          "--stack-color": color,
          "--reveal-delay": `${index * 70}ms`,
        }}
      >
        <Icon />
        <span>{name}</span>
      </div>
    )
  )}

</div>

        </div>

      </div>

    </section>
  );
}
function DevelopmentPlaceholder({ project }) {
  return (
    <div
      className="development-placeholder"
      style={{
        "--project-color": project.color,
      }}
    >
      <div className="dev-background-grid" />

      <div className="dev-glow" />

      {/* Animated Icon */}

      <div className="dev-icon-wrapper">

        <div className="dev-orbit dev-orbit-one" />

        <div className="dev-orbit dev-orbit-two" />

        <div className="dev-icon">
          <FiTool />
        </div>

      </div>

      {/* Status */}

      <div className="dev-status">
        <FiLoader className="dev-loader" />
        IN DEVELOPMENT
      </div>

      <h3>{project.name}</h3>

      <p>Something exciting is being built.</p>

      {/* Animated Loading Bar */}

      <div className="dev-progress">
        <div className="dev-progress-line" />
      </div>

    </div>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState(null);

  const dialogRef = useRef(null);

  function openProject(project) {
    setSelectedProject(project);
    dialogRef.current?.showModal();
  }

  function closeProject() {
    dialogRef.current?.close();
  }

  return (
    <section className="future-projects" id="tools">

      <div className="future-container">

        {/* SECTION HEADER */}

        <div className="projects-heading-row" data-reveal="up">

          <div className="future-heading">

            <div className="section-index">
              <span>02</span>
              <div />
              PROJECTS
            </div>

            <h2>
              Selected <span>Work.</span>
            </h2>

            <p>
              A collection of applications I've worked on,
              from academic projects to community solutions.
            </p>

          </div>

          <a
            href="https://github.com/kaloy404"
            target="_blank"
            rel="noopener noreferrer"
            className="all-projects-link"
          >
            <FiGithub />
            Explore GitHub
            <FiArrowUpRight />
          </a>

        </div>

        {/* PROJECT GRID */}

        <div className="future-project-grid">

        {projects.map((project, index) => (
  <article
    className={`future-project-card ${
      project.featured ? "featured-project" : ""
    }`}
    key={project.id}
    data-reveal="cinematic"
    style={{
      "--project-color": project.color,
      "--reveal-delay": `${index * 120}ms`,
    }}
  >

              {/* PROJECT PREVIEW */}

              <div className="project-preview">

  <div className="preview-grid" />

  <div className="preview-glow" />

  {project.inDevelopment ? (

    <DevelopmentPlaceholder project={project} />

  ) : (

    <div className="project-browser">

      <div className="browser-header">

        <div className="window-controls">
          <span />
          <span />
          <span />
        </div>

        <div className="browser-address">
          {project.name}
        </div>

      </div>

      <img
        src={asset(`img/${project.image}`)}
        alt={`${project.name} application preview`}
        loading="lazy"
      />

    </div>

  )}

</div>

              {/* PROJECT INFORMATION */}

              <div className="future-project-info">

                <div className="project-meta">

                  <span className="project-type">
                    <FiLayers />
                    {project.type}
                  </span>

                  <span className="project-number">
                    / {project.id}
                  </span>

                </div>

                <h3>{project.name}</h3>

                <h4>{project.category}</h4>

                <p>{project.description}</p>

                <div className="project-technologies">

                  {project.technologies.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="project-actions">

  {project.inDevelopment ? (

    <div className="project-development-badge">
      <FiClock />
      <span>In Development</span>
      <span className="development-dot" />
    </div>

  ) : (

    <>
      <button
        type="button"
        className="project-details-button"
        onClick={() => openProject(project)}
      >
        View Project
        <FiArrowRight />
      </button>

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-icon-button"
          aria-label="View source code"
        >
          <FiGithub />
        </a>
      )}

      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="project-icon-button"
          aria-label="View live demo"
        >
          <FiArrowUpRight />
        </a>
      )}
    </>

  )}

</div>

              </div>

            </article>
          ))}

        </div>

      </div>

      {/* PROJECT DETAILS MODAL */}

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProject();
          }
        }}
      >

        {selectedProject && (
          <div
            className="project-dialog-content"
            style={{
              "--project-color": selectedProject.color,
            }}
          >

            <button
              type="button"
              className="dialog-close"
              onClick={closeProject}
              aria-label="Close project details"
              autoFocus
            >
              <FiX />
            </button>

            <img
              src={asset(`img/${selectedProject.image}`)}
              alt={`${selectedProject.name} preview`}
              className="dialog-image"
            />

            <div className="dialog-information">

              <span className="project-type">
                {selectedProject.type}
              </span>

              <h2 id="project-dialog-title">
                {selectedProject.name}
              </h2>

              <p>{selectedProject.overview}</p>

              <h3>Key Features</h3>

              <ul className="dialog-features">

                {selectedProject.features.map((feature) => (
                  <li key={feature}>
                    <FiCheck />
                    {feature}
                  </li>
                ))}

              </ul>

              <h3>Technologies Used</h3>

              <div className="project-technologies">

                {selectedProject.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>

              <div className="project-actions">

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-details-button"
                  >
                    <FiGithub />
                    Source Code
                  </a>
                )}

                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-details-button"
                  >
                    Live Demo
                    <FiArrowUpRight />
                  </a>
                )}

              </div>

            </div>

          </div>
        )}

      </dialog>

    </section>
  );
}


function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const email = "johnmonacillo53@gmail.com";

  const socials = [
    {
      name: "GitHub",
      icon: FiGithub,
      href: "https://github.com/kaloy404",
    },
    {
      name: "Facebook",
      icon: FiFacebook,
      href: "https://facebook.com/kaloy404",
    },
    {
      name: "Instagram",
      icon: FiInstagram,
      href: "https://instagram.com/kaloy_404",
    },
  ];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setNotice("Please copy my email address manually.");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name").trim();
    const senderEmail = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    if (!name || !senderEmail || !subject || !message) {
      setNotice("Please complete all fields.");
      return;
    }

    const body = `
Hi John Carl,

${message}

From: ${name}
Email: ${senderEmail}
    `.trim();

    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setNotice(
      "Send your message through your email application. You can also copy my email address."
    );
  }

  return (
    <section className="future-contact" id="contact">

      {/* BACKGROUND */}

      <div className="contact-background" aria-hidden="true">

        <div className="contact-grid-bg" />

        <div className="contact-ambient contact-light-one" />
        <div className="contact-ambient contact-light-two" />

        <div className="contact-orbit contact-orbit-one" />
        <div className="contact-orbit contact-orbit-two" />
        <div className="contact-orbit contact-orbit-three" />

        {Array.from({ length: 35 }, (_, index) => (
          <span
            key={index}
            className="contact-star"
            style={{
              left: `${(index * 37.7) % 100}%`,
              top: `${(index * 63.4) % 100}%`,
              animationDelay: `${-(index % 6)}s`,
              animationDuration: `${3 + (index % 5)}s`,
            }}
          />
        ))}

      </div>

      <div className="future-container">

        {/* SECTION LABEL */}

        <div className="section-index" data-reveal="up">
          <span>03</span>
          <div />
          CONTACT
        </div>

        <div className="contact-layout">

          {/* LEFT CONTENT */}

          <div className="contact-introduction" data-reveal="left">

            <div className="contact-availability">
              <span className="availability-light" />
              Available for internship opportunities
            </div>

            <h2>
              Let's build
              <br />
              something
              <br />
              <span>together.</span>
            </h2>

            <p className="contact-description">
              I'm currently looking for internship
              opportunities where I can contribute,
              learn from experienced developers, and
              work on meaningful projects.
            </p>

            <p className="contact-description">
              Whether you have an opportunity, a project
              idea, or simply want to connect, I'd love
              to hear from you.
            </p>

            {/* CONTACT DETAILS */}

            <div className="contact-details">

              <div className="contact-detail-card">

                <div className="contact-detail-icon">
                  <FiMail />
                </div>

                <div className="contact-detail-content">

                  <span>Email Address</span>

                  <a href={`mailto:${email}`}>
                    {email}
                  </a>

                </div>

                <button
                  type="button"
                  className="contact-copy"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title={copied ? "Copied!" : "Copy email"}
                >
                  {copied ? <FiCheck /> : <FiCopy />}
                </button>

              </div>

              <div className="contact-detail-card">

                <div className="contact-detail-icon">
                  <FiMapPin />
                </div>

                <div className="contact-detail-content">

                  <span>Location</span>

                  <p>Cebu, Philippines</p>

                </div>

                <span className="contact-timezone">
                  UTC+8
                </span>

              </div>

            </div>

            {/* SOCIAL LINKS */}

            <div className="contact-socials">

              <p>Find me on</p>

              <div className="contact-social-list">

                {socials.map(({ name, icon: Icon, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-icon"
                    aria-label={name}
                    title={name}
                  >
                    <Icon />
                  </a>
                ))}

              </div>

            </div>

            <span
              className="contact-copy-feedback"
              aria-live="polite"
            >
              {copied && "Email address copied!"}
            </span>

          </div>

          {/* RIGHT SIDE - MESSAGE FORM */}

          <div className="contact-form-wrapper" data-reveal="right">

            <div className="contact-form-glow" />

            <form
              className="future-contact-form"
              onSubmit={handleSubmit}
            >

              {/* FORM HEADER */}

              <div className="message-form-header">

                <div className="message-form-icon">
                  <FiMessageSquare />
                </div>

                <div>
                  <h3>Send a message</h3>

                  <p>
                    Have something in mind? Let's talk.
                  </p>
                </div>

              </div>

              {/* NAME */}

              <div className="future-field">

                <label htmlFor="contact-name">
                  Your Name
                </label>

                <div className="future-input">
                  <FiUser />

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Juan Dela Cruz"
                    autoComplete="name"
                    required
                  />
                </div>

              </div>

              {/* EMAIL */}

              <div className="future-field">

                <label htmlFor="contact-email">
                  Email Address
                </label>

                <div className="future-input">
                  <FiMail />

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="juan@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

              </div>

              {/* SUBJECT */}

              <div className="future-field">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <div className="future-input">
                  <FiZap />

                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="Internship opportunity"
                    required
                  />
                </div>

              </div>

              {/* MESSAGE */}

              <div className="future-field">

                <label htmlFor="contact-message">
                  Message
                </label>

                <div className="future-input future-textarea">

                  <FiMessageSquare />

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your opportunity or project..."
                    required
                  />

                </div>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="future-send-button"
              >
                <span>Open Email App</span>
                <FiSend />
              </button>

              <p
                className="future-form-notice"
                aria-live="polite"
              >
                {notice ||
                  "Your message will open in your preferred email application."}
              </p>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

function Footer() {
  return (
    <footer className="future-footer" data-reveal="up">

      <div className="future-footer-container">

        <a href="#home" className="footer-brand">
          <span>{"</>"}</span>
          KALOY
        </a>

        <p>
          © {new Date().getFullYear()} John Carl Monacillo.
          All rights reserved.
        </p>

        <a href="#home" className="footer-top">
          Back to top
          <FiArrowUpRight />
        </a>

      </div>

    </footer>
  );
}

export default function App() {
  const iconRef = useRef(null);
  const wordmarkRef = useRef(null);

  const [introActive, setIntroActive] = useState(() => {
    return !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  });

  // Initialize scroll animations after the intro
  useScrollReveal(!introActive);

  const finishIntro = useCallback(() => {
    setIntroActive(false);
  }, []);

  return (
    <div
      className={`portfolio${introActive ? " is-intro" : ""}`}
    >
      <div
        className="site-content"
        inert={introActive}
      >
        <Navbar
          iconRef={iconRef}
          wordmarkRef={wordmarkRef}
        />

        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      {introActive && (
        <IntroAnimation
          iconTargetRef={iconRef}
          wordmarkTargetRef={wordmarkRef}
          onComplete={finishIntro}
        />
      )}
    </div>
  );
}