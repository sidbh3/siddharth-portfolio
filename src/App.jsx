import { useEffect, useState } from "react";
import { profile, stats, skills, experience, projects, education } from "./data/portfolio.js";

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="nav">
      <a className="logo" href="#top">SB<span>.</span></a>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="btn btn-small" href="/Siddharth_Bhatia_Resume.pdf" download>Download CV</a>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" />
      <div className="hero-inner">
        <p className="eyebrow">👋 Hello, I&apos;m</p>
        <h1>{profile.name}</h1>
        <h2><span className="gradient-text">{profile.role}</span> · MERN Stack</h2>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-badges">
          <span>📍 {profile.location}</span>
          <span className="available">● {profile.availability}</span>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">View My Projects →</a>
          <a className="btn btn-outline" href="#contact">Get In Touch</a>
          <a className="btn btn-ghost" href="/Siddharth_Bhatia_Resume.pdf" download>↓ Resume</a>
        </div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </div>
      <div className="hero-card">
        <div className="avatar">SB</div>
        <h3>{profile.name}</h3>
        <p>{profile.stack}</p>
        <div className="hero-stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <p className="card-note">Open to Full Stack / MERN / Backend &amp; AI Engineer roles — India &amp; Remote</p>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, sub }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export default function App() {
  const [activeSkill, setActiveSkill] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const skillGroups = activeSkill === "All" ? skills : skills.filter((g) => g.group === activeSkill);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />

        <section id="about" className="section reveal">
          <SectionHeading kicker="About Me" title="Building products that scale — and ship" sub="From defence-grade document intelligence to real-time compliance platforms, I focus on clean architecture, measurable performance wins, and AI that actually saves people time." />
          <div className="about-grid">
            <div className="card">
              <h3>What I do</h3>
              <p>Full-stack development across the MERN stack — React frontends that feel fast, Node.js APIs that stay reliable under load, and MongoDB schemas tuned for real queries. I&apos;ve shipped microservices with RabbitMQ, real-time features with WebSockets &amp; Redis Pub/Sub, and AI features with OpenAI APIs and LLMs.</p>
              <p>Currently at Ekvayu Tech, where I&apos;ve delivered enterprise work for startups and the Indian Air Force.</p>
            </div>
            <div className="card highlight-card">
              <h3>At a glance</h3>
              <ul className="facts">
                <li><strong>Role:</strong> Full Stack Developer, Ekvayu Tech Pvt. Ltd.</li>
                <li><strong>Experience:</strong> 2.5+ years (Jul 2024 — Present)</li>
                <li><strong>Education:</strong> B.Tech CSE, COER (2020–2024) · CGPA 7.04/10</li>
                <li><strong>Current CTC:</strong> ₹5.88 LPA · <strong>Expected:</strong> ₹7–10 LPA</li>
                <li><strong>Location:</strong> Noida · Open to relocation &amp; remote</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section reveal">
          <SectionHeading kicker="Skills" title="My technical toolkit" sub="The stack I use every day — plus the AI tooling I bring into production work." />
          <div className="filter-row">
            {["All", ...skills.map((s) => s.group)].map((g) => (
              <button key={g} className={activeSkill === g ? "chip active" : "chip"} onClick={() => setActiveSkill(g)}>{g}</button>
            ))}
          </div>
          <div className="skills-grid">
            {skillGroups.map((g) => (
              <div key={g.group} className="card skill-card">
                <h3>{g.group}</h3>
                <div className="tags">{g.items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section reveal">
          <SectionHeading kicker="Experience" title="Where I've worked" />
          {experience.map((job) => (
            <article key={job.company} className="card timeline-card">
              <div className="timeline-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="company">{job.company} · {job.location}</p>
                </div>
                <span className="period">{job.period}</span>
              </div>
              <ul className="bullets">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
          <div className="card edu-card">
            <div>
              <h3>🎓 {education.degree}</h3>
              <p>{education.school} · {education.period}</p>
            </div>
            <strong>{education.cgpa}</strong>
          </div>
        </section>

        <section id="projects" className="section reveal">
          <SectionHeading kicker="Projects" title="Featured work" sub="Production projects with real users, real data, and measurable impact." />
          <div className="projects-grid">
            {projects.map((p) => (
              <article key={p.title} className="card project-card">
                <div className="metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="bullets small">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="tags">{p.stack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </article>
            ))}
          </div>
          <p className="more-note">More work on GitHub — <a href={profile.github} target="_blank" rel="noreferrer">github.com/sidbh3 ↗</a></p>
        </section>

        <section id="contact" className="section reveal">
          <SectionHeading kicker="Contact" title="Let's build something great" sub="I'm available from 2 Dec 2026 and open to Full Stack, MERN, Backend & AI Engineer roles." />
          <div className="contact-grid">
            <div className="card">
              <h3>Reach me directly</h3>
              <p><strong>Email:</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p><strong>Phone:</strong> <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>
              <p><strong>Location:</strong> {profile.location}</p>
              <div className="socials wrap">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
              </div>
              <a className="btn btn-primary" href="/Siddharth_Bhatia_Resume.pdf" download>Download Resume (PDF)</a>
            </div>
            <form className="card contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <h3>Send a message</h3>
              <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
              <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
              <label>Message<textarea required rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Hi Siddharth, we'd love to talk about…" /></label>
              {sent
                ? <p className="sent">Thanks {form.name || "—"}! Your message is ready — please also email me directly at {profile.email} so I don't miss it. ✓</p>
                : <button className="btn btn-primary" type="submit">Send Message</button>}
              <p className="form-note">This form is a demo — for a guaranteed reply, email me directly.</p>
            </form>
          </div>
        </section>
      </main>
      <footer>
        <p>© 2026 {profile.name} · Full Stack Developer (MERN) · Built with React + Vite</p>
        <p><a href="#top">Back to top ↑</a></p>
      </footer>
    </div>
  );
}
