import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, BrainCircuit,
  Check, Code2, Command, Database, GraduationCap, Layers3, Mail, MapPin,
  Menu, Monitor, Phone, Send, Sparkles, X, Github, Linkedin,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
const Scene = lazy(() => import("./components/Scene.jsx"));

const navItems = [
  ["About", "about"],
  ["Work", "work"],
  ["Skills", "skills"],
  ["Journey", "journey"],
  ["More", "more"],
  ["Contact", "contact"],
];

const projects = [
  {
    number: "01",
    name: "SwasthyaMitra",
    type: "HEALTHCARE · AI",
    summary: "A healthcare assistance platform designed to make patient information easier to organize and act on.",
    detail: "Patient information management, professional support, and AI-powered report extraction.",
    stack: ["MERN", "AI integration", "Healthcare"],
    style: "health",
    preview: "Care, with clarity.",
  },
  {
    number: "02",
    name: "MERN + AI Tourism",
    type: "TRAVEL · PERSONALIZATION",
    summary: "A travel-planning experience bringing full-stack product thinking and AI-assisted recommendations together.",
    detail: "AI-powered trip planning with the goal of making travel feel more personal.",
    stack: ["MongoDB", "Express", "React", "Node.js", "AI"],
    style: "travel",
    preview: "Somewhere new.",
  },
  {
    number: "03",
    name: "CareConnect",
    type: "FEATURED PROJECT",
    summary: "The project brief asks for CareConnect, but no existing description or technology list was available in this workspace.",
    detail: "Add verified project details to publish this case study.",
    stack: ["Details needed"],
    style: "care",
    preview: "Your project, here.",
    unavailable: true,
    liveUrl: "https://careconnect-9d2w.onrender.com",
  },
];

const skillGroups = [
  { title: "Programming", icon: Code2, items: ["JavaScript", "Python"] },
  { title: "Frontend", icon: Monitor, items: ["HTML5", "CSS3", "React.js"] },
  { title: "Backend", icon: Layers3, items: ["Node.js", "Express.js"] },
  { title: "Data", icon: Database, items: ["MongoDB", "MySQL"] },
  { title: "AI & Data", icon: BrainCircuit, items: ["NumPy", "Pandas", "AI tools & APIs", "AI integration"] },
  { title: "Core CS", icon: Command, items: ["Operating systems", "DBMS", "Computer networks"] },
  { title: "Tools", icon: Asterisk, items: ["Git", "GitHub", "VS Code"] },
];

const softSkills = [
  "Leadership", "Team collaboration", "Problem-solving", "Creative thinking",
  "Time management", "Critical thinking", "Innovation", "Quick adaptability",
  "Self-learning", "Willingness to learn new technologies",
];

const experiences = [
  "Developed full-stack applications with the MERN stack.",
  "Built responsive interfaces with React, HTML, and CSS.",
  "Integrated REST APIs and databases into web applications.",
  "Explored AI tools, APIs, and practical integration patterns.",
  "Practiced debugging and structured problem-solving.",
  "Used Git and GitHub throughout project development.",
];

function Reveal({ children, className = "", delay = 0 }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CardTilt({ children, className = "", maxTilt = 7 }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const onMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt;
    const ry = (px - 0.5) * maxTilt;
    ref.current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    ref.current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "";
  };

  return (
    <div ref={ref} className={`tilt-card ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, aside }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </div>
  );
}

function ProjectPreview({ project }) {
  return (
    <div className={`project-art ${project.style}`} aria-label={`${project.name} visual preview`}>
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-window">
        <div className="art-window-top"><span /><span /><span /><i>{project.type}</i></div>
        {project.style === "health" ? (
          <div className="health-ui">
            <div className="health-mark"><span>+</span><b>wellspace</b></div>
            <div className="health-greeting">Your health,<br /><em>in good hands.</em></div>
            <div className="health-row"><span /><i /><i /><i /></div>
            <div className="health-card"><div className="health-heart">♡</div><span>Care plan<br /><b>Looking good</b></span><ArrowUpRight size={14} /></div>
          </div>
        ) : project.style === "travel" ? (
          <div className="travel-ui">
            <div className="travel-label">A little farther</div>
            <div className="travel-title">Find your<br /><em>elsewhere.</em></div>
            <div className="travel-photo"><div className="travel-sun" /><div className="travel-mountain" /><span>KYOTO, JAPAN</span></div>
            <div className="travel-search"><span>Where to?</span><ArrowRight size={12} /></div>
          </div>
        ) : (
          <div className="care-ui"><div className="care-orb">C</div><span>CARECONNECT</span><b>Connection starts<br />with care.</b><small>Project details pending verification</small></div>
        )}
      </div>
      <span className="art-index">{project.number} / 03</span>
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isLight = theme === "light";
  return (
    <button
      type="button"
      className={`theme-toggle ${isLight ? "is-light" : ""}`}
      onClick={onToggle}
      aria-label={isLight ? "Switch to dark 3D studio theme" : "Switch to light 3D studio theme"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
    >
      <span className="toggle-track">
        <span className="toggle-thumb" />
      </span>
    </button>
  );
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Dinesh Prusty, home">
        <span className="brand-wordmark">Dinesh<span>.</span></span>
        <span className="brand-sub">DEVELOPER · BUILDER</span>
      </a>
      <div className="header-controls">
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const roles = ["MERN stack developer", "AI enthusiast", "full-stack builder", "curious problem solver"];
  const [role, setRole] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setRole((current) => (current + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-center">
        <Reveal className="hero-stack">
          <p className="eyebrow hero-eyebrow"><span className="status-pulse" />AVAILABLE FOR INTERESTING BUILDS</p>
          <h1 className="hero-display">
            I’M DINESH
          </h1>
          <p className="hero-tagline">
            <span>MERN STACK DEVELOPER</span>
            <i>|</i>
            <span>AI ENTHUSIAST</span>
            <i>|</i>
            <span>PROBLEM SOLVER</span>
          </p>
          <p className="hero-motto">Ideas into <span>experiences.</span></p>
          <div className="hero-role">
            <span className="role-prefix">I’m Dinesh —</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={role}
                className="role-active"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {roles[role]}.
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="hero-description">
            Computer Science student, MERN developer, and AI enthusiast building useful things for the web—one thoughtful detail at a time.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={16} /></a>
            <button className="button button-quiet" type="button" onClick={() => window.print()}>Save my résumé <ArrowDown size={15} /></button>
          </div>
          <div className="hero-location"><MapPin size={14} /> Bhubaneswar, India <span className="location-separator">/</span> B.Tech CSE · 2023—27</div>
        </Reveal>
      </div>

      <a className="scroll-pill" href="#about" aria-label="Scroll to about section">
        <ArrowDown size={13} />
      </a>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 — 07</span></div>
      <aside className="side-note">CRAFT · CODE · CURIOSITY</aside>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-shell">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Building with<br /><span>intent.</span></>} aside="01 / THE PERSON BEHIND THE PIXELS" />
        <div className="about-layout">
          <Reveal className="about-copy studio-panel">
            <p className="lead-copy">I’m Dinesh Prusty—a Computer Science Engineering student drawn to the space where <em>full-stack engineering</em> meets <em>artificial intelligence.</em></p>
            <p>I enjoy turning a rough idea into a practical, polished product. From shaping a thoughtful interface to connecting APIs and data behind the scenes, I like understanding how all the pieces fit—and making the experience feel effortless.</p>
            <p>Currently studying at NM Institute of Engineering and Technology in Bhubaneswar, I’m growing my craft through hands-on projects and collaborative builds. I’m working toward a career building thoughtful web products where full-stack engineering and useful AI meet.</p>
            <a className="text-link" href="#contact">A little more about what I’m looking for <ArrowRight size={15} /></a>
          </Reveal>
          <div className="about-facts">
            <Reveal delay={0.05}><CardTilt className="fact-card"><span className="fact-symbol"><Code2 size={18} /></span><small>MY KIND OF PROBLEM</small><b>Complex idea.<br />Simple experience.</b><p>Interfaces, APIs & the details in between.</p></CardTilt></Reveal>
            <Reveal delay={0.14}><CardTilt className="fact-card fact-card-accent"><span className="fact-symbol"><BrainCircuit size={18} /></span><small>WHAT I’M EXPLORING</small><b>Useful AI,<br />thoughtfully built.</b><p>Practical integrations over novelty for novelty’s sake.</p></CardTilt></Reveal>
            <Reveal className="fact-wide-wrap" delay={0.22}><CardTilt className="fact-card fact-card-wide"><span className="fact-symbol"><MapPin size={18} /></span><div><small>BASED IN</small><b>Bhubaneswar, Odisha, India</b></div><span className="fact-coordinate">20.2961° N<br />85.8245° E</span></CardTilt></Reveal>
          </div>
        </div>
        <div className="about-stats studio-panel-strip">
          <div><b>2023<span>—</span>27</b><small>UNDERGRADUATE JOURNEY</small></div>
          <div><b>8<span>.0</span></b><small>CGPA · AS PROVIDED</small></div>
          <div><b>05</b><small>HACKATHONS PARTICIPATED</small></div>
          <div><b>∞</b><small>THINGS STILL TO LEARN</small></div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="section-shell">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Made to be<br /><span>meaningful.</span></>} aside="02 / PROJECTS & EXPERIMENTS" />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.08}>
              <CardTilt className={`project-card ${project.unavailable ? "project-unavailable" : ""}`} maxTilt={6}>
                <ProjectPreview project={project} />
                <div className="project-meta"><span>{project.type}</span><span>0{index + 1} — 03</span></div>
                <div className="project-title-row"><h3>{project.name}</h3>{!project.unavailable && <span className="project-arrow"><ArrowUpRight size={17} /></span>}</div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {project.liveUrl && <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={13} /></a>}
                {project.unavailable && <p className="missing-link-note">The full case study will appear once verified details are supplied.</p>}
              </CardTilt>
            </Reveal>
          ))}
        </div>
        <p className="work-footnote"><span>↳</span> Project visuals are original interface concepts—not screenshots of deployed products.</p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-shell">
        <SectionHeading eyebrow="THE TOOLKIT" title={<>Learning by<br /><span>building.</span></>} aside="03 / SKILLS, NOT SCORECARDS" />
        <p className="skills-intro">Tools I reach for, concepts I’m learning, and technologies I enjoy putting to work. No arbitrary percentages—just a practice that keeps evolving.</p>
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, items }, index) => (
            <Reveal key={title} delay={index * 0.035}>
              <CardTilt className={`skill-group ${index === 4 ? "skill-group-featured" : ""}`} maxTilt={6}>
                <div className="skill-head"><span className="skill-icon"><Icon size={17} /></span><span className="skill-count">{String(items.length).padStart(2, "0")}</span></div>
                <h3>{title}</h3>
                <div className="skill-chips">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </CardTilt>
            </Reveal>
          ))}
        </div>
        <div className="soft-skills studio-panel-strip">
          <span className="soft-label">HOW I WORK</span>
          <div className="soft-tags">{softSkills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <div className="section-shell">
        <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning in<br /><span>motion.</span></>} aside="04 / EDUCATION & PRACTICE" />
        <div className="journey-layout">
          <div className="education-column studio-panel">
            <p className="column-label"><GraduationCap size={15} /> EDUCATION</p>
            <div className="timeline">
              <Reveal className="timeline-entry"><span className="timeline-dot" /><span className="timeline-date">2023 — 2027 · PURSUING</span><h3>NM Institute of Engineering<br />and Technology</h3><p>B.Tech, Computer Science Engineering</p><span className="timeline-result">CGPA&nbsp; 8.0</span><span className="timeline-place">Bhubaneswar, Odisha</span></Reveal>
              <Reveal className="timeline-entry" delay={0.1}><span className="timeline-dot" /><span className="timeline-date">2021 — 2023</span><h3>BIET +2 Higher Secondary<br />School, Dhenkanal</h3><p>Intermediate (12th), Science</p><span className="timeline-place">Odisha, India</span></Reveal>
            </div>
          </div>
          <div className="experience-column studio-panel">
            <p className="column-label"><Code2 size={15} /> PRACTICAL EXPERIENCE</p>
            <div className="experience-intro"><h3>Learning by doing.<br /><span>Building as I go.</span></h3><p>Hands-on development experience through projects and collaborative technical events—not a claim of formal employment.</p></div>
            <ul className="experience-list">{experiences.map((item, index) => <Reveal key={item} delay={index * 0.04}><li><span className="experience-index">0{index + 1}</span><span>{item}</span><Check size={14} /></li></Reveal>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function More() {
  const events = [
    ["Festronix", "Collaborative technical event"],
    ["InnovateX 5.0", "Innovation & rapid prototyping"],
    ["Techspire 1.0", "Teamwork & problem-solving"],
  ];
  const certs = ["Python Programming", "AI & Machine Learning", "AI Fluency Framework & Foundations", "Technical Hackathon Participation"];

  return (
    <section className="section more-section" id="more">
      <div className="section-shell">
        <SectionHeading eyebrow="BEYOND THE BUILD" title={<>Curiosity, in<br /><span>company.</span></>} aside="05 / EVENTS & LEARNING" />
        <div className="more-layout">
          <div className="events-block studio-panel">
            <div className="more-heading"><h3>Hackathons & events</h3><span>05 PARTICIPATED</span></div>
            <p className="more-intro">A room full of ideas, a deadline, and a team to figure it out with. Five hackathons have made for a pretty good classroom.</p>
            <div className="event-list">{events.map(([name, info], index) => (
              <Reveal key={name} className="event-row" delay={index * 0.07}><span className="event-number">0{index + 1}</span><div><h4>{name}</h4><p>{info}</p></div><span className="event-mark">↗</span></Reveal>
            ))}</div>
            <p className="event-disclaimer">Participation noted; no awards or placements claimed. Photos and certificates were not provided.</p>
          </div>
          <div className="certs-block studio-panel">
            <div className="more-heading"><h3>Learning & certifications</h3><span>AREAS OF STUDY</span></div>
            <p className="more-intro">A growing foundation across software development and applied AI.</p>
            <div className="cert-list">{certs.map((cert, index) => <Reveal key={cert} className="cert-row" delay={index * 0.06}><span className="cert-icon"><Sparkles size={15} /></span><span>{cert}</span><span className="cert-count">0{index + 1}</span></Reveal>)}</div>
            <p className="event-disclaimer">Credential images and issuing organizations were not supplied.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [sending, setSending] = useState(false);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus({ state: "idle", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent. Please try again.");
      setStatus({ state: "success", message: result.message || "Thanks for reaching out. Your message is on its way." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ state: "error", message: error.message || "Could not connect to the contact service. Please email me directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="section-shell">
        <SectionHeading eyebrow="YOUR TURN" title={<>Let’s make something<br /><span>matter.</span></>} aside="06 / SAY HELLO" />
        <div className="contact-layout">
          <div className="contact-copy studio-panel">
            <p>Have an interesting challenge, a product idea, or a kind hello? I’d love to hear what you’re thinking.</p>
            <a className="contact-email" href="mailto:prustydinesh33@gmail.com"><Mail size={17} />prustydinesh33@gmail.com<ArrowUpRight size={15} /></a>
            <a className="contact-detail" href="tel:+919938845498"><Phone size={15} />+91 99388 45498</a>
            <div className="contact-detail"><MapPin size={15} />Bhubaneswar, Odisha, India</div>
            <div className="contact-social-links">
              <a className="contact-detail" href="https://www.linkedin.com/in/dinesh-prusty-486675302?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn<ArrowUpRight size={13} /></a>
              <a className="contact-detail" href="https://github.com/dineshprusty" target="_blank" rel="noreferrer"><Github size={15} />GitHub<ArrowUpRight size={13} /></a>
            </div>
          </div>
          <form className="contact-form studio-panel" onSubmit={submit}>
            <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} autoComplete="name" required maxLength={100} placeholder="What should I call you?" /></label><label>Email address<input name="email" value={form.email} onChange={update} type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div>
            <label>Subject<input name="subject" value={form.subject} onChange={update} required maxLength={160} placeholder="What’s on your mind?" /></label>
            <label>Your message<textarea name="message" value={form.message} onChange={update} required minLength={10} maxLength={5000} rows={4} placeholder="Tell me a little about it…" /></label>
            <div className="form-submit-row"><button className="button button-primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send a message"}{sending ? <span className="send-spinner" /> : <Send size={15} />}</button><span>Usually replies within a couple of days.</span></div>
            <p className={`form-status ${status.state}`} aria-live="polite">{status.message}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home"><span className="brand-wordmark">Dinesh<span>.</span></span><span className="brand-sub">MADE WITH INTENTION</span></a>
      <span className="footer-note">A work in progress. That’s the point.</span>
      <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
      <span className="footer-year">© {new Date().getFullYear()} DINESH PRUSTY</span>
    </footer>
  );
}

function PrintResume() {
  return (
    <div className="print-resume" aria-hidden="true">
      <h1>Dinesh Prusty</h1>
      <p>Computer Science Engineering student · MERN Stack Developer · AI Enthusiast</p>
      <p>Bhubaneswar, Odisha, India · prustydinesh33@gmail.com · +91 99388 45498</p>
      <h2>Profile</h2>
      <p>Computer Science Engineering student interested in full-stack development and Artificial Intelligence. Builds practical web applications using the MERN stack and explores AI integrations.</p>
      <h2>Education</h2>
      <p><b>NM Institute of Engineering and Technology</b> · B.Tech Computer Science Engineering · 2023–2027 · CGPA: 8.0</p>
      <p><b>BIET +2 Higher Secondary School, Dhenkanal</b> · Intermediate (12th), Science · 2021–2023</p>
      <h2>Technical skills</h2>
      <p>JavaScript, Python, HTML5, CSS3, React.js, Node.js, Express.js, MongoDB, MySQL, NumPy, Pandas, AI tools and APIs, Git, GitHub, VS Code, Operating Systems, DBMS, Computer Networks.</p>
      <h2>Selected projects</h2>
      <p><b>SwasthyaMitra</b> · Healthcare assistance platform for patient information management, healthcare professional support, and AI-powered report extraction.</p>
      <p><b>MERN + AI Tourism Application</b> · Full-stack travel planning application with AI-powered trip planning.</p>
      <h2>Practical experience</h2>
      <p>Developed full-stack applications, built responsive React interfaces, integrated REST APIs and databases, explored AI tools, and practiced collaborative project development with Git and GitHub.</p>
      <h2>Hackathons & learning</h2>
      <p>Participated in 5 hackathons. Events: Festronix, InnovateX 5.0, Techspire 1.0. Learning areas: Python Programming, AI & Machine Learning, AI Fluency Framework & Foundations.</p>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("studio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("studio-theme", theme);
    } catch {
      // Ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#eae6df" : "#1a222d");
  }, [theme]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".section-heading .eyebrow").forEach((element) => {
        gsap.fromTo(element, { opacity: 0.35 }, {
          opacity: 1,
          duration: 0.7,
          scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <div className="portfolio-shell">
      <Suspense fallback={<div className="global-scene-fallback" aria-hidden="true" />}>
        <Scene theme={theme} />
      </Suspense>
      <div className="scene-vignette" aria-hidden="true" />
      <div className="site-foreground">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Work />
          <Skills />
          <Journey />
          <More />
          <Contact />
        </main>
        <Footer />
      </div>
      <PrintResume />
    </div>
  );
}
