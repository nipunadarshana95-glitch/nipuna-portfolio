import React from "react";
import ReactDOM from "react-dom/client";
import { Github, Linkedin, Mail, Download, ExternalLink, MapPin, Phone, Menu, X } from "lucide-react";
import "./styles.css";

const projects = [
  {
    title: "SafeRide – School Transport Tracking System",
    description: "A real-time student transport safety solution with GPS tracking, geofencing, driver monitoring, and improved visibility for parents.",
    stack: ["React", "Node.js", "MongoDB", "GPS"],
    link: "https://github.com/nipunadarshana95-glitch/77-CP"
  },
  {
    title: "Event Management System",
    description: "A service-oriented enterprise application built with RESTful APIs and modular services for scalable event operations and efficient data flow.",
    stack: [".NET", "REST API", "MVC", "SQL"],
    link: "https://github.com/nipunadarshana95-glitch/SOC-Project"
  },
  {
    title: "Mobile Application Development",
    description: "Responsive mobile applications with intuitive interfaces and backend service integration.",
    stack: ["Java", "Android", "Firebase"],
    link: "https://github.com/nipunadarshana95-glitch/Mobile-Application-Development"
  },
  {
    title: "MediCare Plus",
    description: "A hospital appointment and management platform supporting patients, doctors, and administrators through role-based dashboards.",
    stack: ["PHP", "MySQL", "JavaScript", "CSS"],
    link: "https://github.com/nipunadarshana95-glitch/MediCarePlus"
  }
];

const skills = [
  "Manual Testing", "Bug Reporting", "Test Cases", "Regression Testing",
  "Java", "JavaScript", "React", "Node.js", "PHP", "HTML & CSS",
  "MongoDB", "MySQL", "Firebase", "Git", "Postman", "Android Studio"
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>ND<span>.</span></a>
          <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">HELLO, I’M</p>
              <h1>Nipuna <span>Darshana</span></h1>
              <h2>IT Undergraduate & Aspiring QA Engineer</h2>
              <p className="lead">
                I build practical software solutions and focus on delivering reliable, user-friendly digital experiences.
                I am currently seeking an internship where I can grow through real-world QA and software development work.
              </p>
              <div className="hero-actions">
                <a className="btn primary" href="#projects">View My Work</a>
                <a className="btn secondary" href="/assets/Nipuna-Darshana-CV.pdf" download>
                  <Download size={18} /> Download CV
                </a>
              </div>
              <div className="social-row">
                <a aria-label="GitHub" href="https://github.com/nipunadarshana95-glitch" target="_blank" rel="noreferrer"><Github /></a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/in/nipuna-darshana-40b6a7379/" target="_blank" rel="noreferrer"><Linkedin /></a>
                <a aria-label="Email" href="mailto:nipunadarshana95@gmail.com"><Mail /></a>
              </div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-backdrop"></div>
              <img src="/assets/profile.jpeg" alt="Nipuna Darshana" className="portrait" />
              <div className="status-card">
                <span></span>
                Open to internship opportunities
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container split">
            <div>
              <p className="section-kicker">ABOUT ME</p>
              <h2 className="section-title">Motivated by quality and continuous learning.</h2>
            </div>
            <div className="about-text">
              <p>
                I am a detail-oriented BSc (Hons) Information Technology undergraduate at ICBT Campus.
                My interests include software quality assurance, full-stack web development, mobile development,
                database systems, and building useful solutions for real-world problems.
              </p>
              <p>
                I work well in teams, learn quickly, and approach responsibilities with organization and commitment.
                My goal is to grow into a professional QA Engineer while continuing to strengthen my development skills.
              </p>
              <div className="quick-info">
                <span><MapPin size={18}/> Badulla, Sri Lanka</span>
                <span><Mail size={18}/> nipunadarshana95@gmail.com</span>
                <span><Phone size={18}/> 070 287 5164</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="container">
            <p className="section-kicker">SKILLS</p>
            <h2 className="section-title">Tools and technologies I work with.</h2>
            <div className="skills-grid">
              {skills.map(skill => <span className="skill-chip" key={skill}>{skill}</span>)}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <p className="section-kicker">FEATURED PROJECTS</p>
            <h2 className="section-title">Selected work and university projects.</h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-number">0{index + 1}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="stack">
                    {project.stack.map(item => <span key={item}>{item}</span>)}
                  </div>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    View on GitHub <ExternalLink size={16}/>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section alt">
          <div className="container">
            <p className="section-kicker">EDUCATION & CERTIFICATIONS</p>
            <h2 className="section-title">My academic journey.</h2>
            <div className="timeline">
              <div className="timeline-item">
                <span>2024 – Present</span>
                <h3>BSc (Hons) in Information Technology</h3>
                <p>ICBT Campus</p>
              </div>
              <div className="timeline-item">
                <span>2025</span>
                <h3>Certificate in Full-Stack Development</h3>
                <p>SKYREK</p>
              </div>
              <div className="timeline-item">
                <span>2025</span>
                <h3>Certificate in Artificial Intelligence & Machine Learning</h3>
                <p>SKYREK</p>
              </div>
              <div className="timeline-item">
                <span>2024</span>
                <h3>Certificate in English</h3>
                <p>College of Technology, Badulla</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-card">
            <div>
              <p className="section-kicker">LET’S CONNECT</p>
              <h2>Have an internship or project opportunity?</h2>
              <p>I would be happy to discuss QA, software development, and collaborative project opportunities.</p>
            </div>
            <a className="btn primary" href="mailto:nipunadarshana95@gmail.com">
              <Mail size={18}/> Contact Me
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Nipuna Darshana. All rights reserved.</p>
          <div>
            <a href="https://github.com/nipunadarshana95-glitch" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/nipuna-darshana-40b6a7379/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
