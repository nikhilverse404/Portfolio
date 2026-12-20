import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Instagram, Mail, MapPin,
  Code2, GraduationCap, Lightbulb, Braces, ExternalLink, Send, Sparkles,
  CheckCircle2, BookOpen, Menu, Globe2
} from "lucide-react";
import Navbar from "./components/Navbar";
import { Section } from "./components/Section";
import Terminal from "./components/Terminal";
import GitHub from "./components/GitHub";
import "./components/ascii-portrait";
import JourneyTimeline from "./components/JourneyTimeline";
import { profile, skills, projects, journey, articles } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function App() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState("All");
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [guestNotice, setGuestNotice] = useState("");
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const categories = ["All", "Web application", "Personal brand", "Analytics concept"];
  const visibleProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  function submitGuestbook(event) {
    event.preventDefault();
    if (!guestName.trim() || !guestMessage.trim()) return;
    setGuestNotice("Thanks for stopping by! Guestbook publishing will be enabled after the database is connected.");
    setGuestName("");
    setGuestMessage("");
  }

  function submitContact(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get("subject"));
    const body = encodeURIComponent(`Hi Nikhil,\n\n${form.get("message")}\n\nFrom: ${form.get("name")} (${form.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setContactSent(true);
  }

  return (
    <div className="app-shell">
      <Navbar dark={dark} setDark={setDark} />

      <main>
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <span className="availability"><span className="status-dot" /> OPEN TO LEARNING & COLLABORATION</span>
              <p className="hero-kicker">HELLO, WORLD! I'M</p>
              <h1><span className="hero-first-name">Nikhil</span><br /><span className="hero-last-name">Namdeo<span className="hero-period">.</span></span></h1>
              <h2>Student. Developer.<br className="desktop-break" /> Problem Solver.</h2>
              <p className="hero-description">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-secondary" href="#contact">Let's connect <Send size={15} /></a>
              </div>
              <div className="social-row">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
                <a href={profile.linkedin} target="Nikhil Namdeo" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
                <a href={profile.instagram} target="nikhillll_20" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
                <span className="location"><MapPin size={13} /> {profile.location}</span>
              </div>
            </motion.div>
          </div>

          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="art-glow" />
            <ascii-portrait aria-label="Animated ASCII portrait of Nikhil Namdeo" />
            <div className="code-card card-top"><Code2 size={18} /><span>build()</span><b>↗</b></div>
            <div className="code-card card-bottom"><Braces size={17} /><span>ideas → reality</span></div>
            <div className="floating-chip chip-one">{"< / >"}</div>
            <div className="floating-chip chip-two"><Sparkles size={17} /></div>
          </motion.div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /></a>
        </section>

        <section className="ticker" aria-label="Interests">
          <div className="ticker-track">
            {["BUILD", "LEARN", "EXPERIMENT", "SOLVE", "REPEAT", "BUILD", "LEARN", "EXPERIMENT", "SOLVE", "REPEAT"].map((word, i) => <span key={i}>{word}<i>✳</i></span>)}
          </div>
        </section>

        <Section id="about" eyebrow="About" title="Curiosity is where it starts." description="A little about the person behind the code.">
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I'm a Computer Science and Engineering student interested in how technology can turn thoughtful ideas into useful experiences.</p>
              <p className="body-copy">I enjoy learning by doing: exploring programming fundamentals, experimenting with web technologies, and breaking big problems into smaller steps. I'm at the beginning of my journey, and that's what makes every new build an opportunity to improve.</p>
              <a className="text-link" href="#journey">Explore my journey <ArrowUpRight size={15} /></a>
            </div>
            <div className="identity-grid">
              <div className="identity-card"><GraduationCap /><span>01</span><h3>Student</h3><p>I believe every day is an opportunity to learn something new. Exploring computer science, understanding the fundamentals, and growing one step at a time.</p></div>
              <div className="identity-card"><Code2 /><span>02</span><h3>Developer</h3><p>I enjoy turning ideas into something real. Experimenting with code, building meaningful projects, and learning through every line I write.</p></div>
              <div className="identity-card"><Lightbulb /><span>03</span><h3>Explorer</h3><p>Curiosity keeps me moving forward. I love discovering new technologies, exploring different possibilities, and seeing what I can create with them.</p></div>
              <div className="identity-card"><Braces /><span>04</span><h3>Problem Solver</h3><p>I see every challenge as a chance to understand something better. Breaking complex problems into smaller steps and finding thoughtful ways to solve them.</p></div>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="What I'm learning & using." description="A growing toolkit. The labels reflect my current learning stage, not a claim of mastery.">
          <div className="skills-grid">
            {skills.map((group, index) => (
              <motion.div className="skill-card" key={group.group} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="skill-number">0{index + 1}</div>
                <h3>{group.group}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Ideas taking shape." description="A few projects and concepts I'm working on. Their status is shown honestly as they evolve.">
          <div className="filter-row">
            {categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={filter === category ? "filter active" : "filter"}>{category}</button>)}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <motion.article layout className="project-card" key={project.number}>
                <div className={`project-visual visual-${project.number}`}>
                  <span className="project-index">{project.number} / PROJECT</span>
                  <div className="visual-symbol">{project.number === "01" ? <Globe2 /> : project.number === "02" ? <Code2 /> : <Sparkles />}</div>
                  <span className="visual-caption">{project.category}</span>
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links">
                    {project.href ? <a href={project.href} target="_blank" rel="noreferrer">Live project <ExternalLink size={14} /></a> : <span className="muted">Live link coming later</span>}
                    {project.github ? <a href={project.github} target="_blank" rel="noreferrer">Source code <Github size={14} /></a> : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section
          id="github"
          className="github-section"
          eyebrow="GitHub"
          title="A window into my GitHub."
          subtitle="Where ideas turn into code."
          description="A space for my projects, experiments, and little discoveries along the way. Every commit is another step in learning, building, and getting better."
        >
          <GitHub />
        </Section>

        <Section id="journey" eyebrow="Journey" title="The journey so far." description="Not a finished story — just the milestones, lessons and next steps.">
          <JourneyTimeline items={journey} />
        </Section>

        <Section id="terminal" eyebrow="Terminal" title="Explore through the terminal." description="A tiny command-line tour of this portfolio. Try typing help.">
          <Terminal />
        </Section>

        <Section id="notes" eyebrow="Notes" title="Learning out loud." description="A future home for technical notes, project breakdowns and things worth sharing.">
          <div className="blog-grid">
            {articles.map((article, index) => (
              <article className="blog-card" key={article.title}>
                <div className="blog-icon"><BookOpen size={20} /><span>0{index + 1}</span></div>
                <div className="blog-meta">{article.category} <span>·</span> {article.date}</div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className="coming-soon">{article.read}</span>
              </article>
            ))}
          </div>
        </Section>

        <Section id="guestbook" eyebrow="Guestbook" title="Leave a little note." description="A simple guestbook concept. Messages are not published or stored until a database and moderation are configured.">
          <div className="guestbook-box">
            <div><span className="eyebrow">GUESTBOOK / 001</span><h3>Thanks for visiting.</h3><p className="body-copy">If something here sparked an idea, leave a short note. This form is currently a front-end preview.</p></div>
            <form onSubmit={submitGuestbook} className="stack-form">
              <label>Your name<input value={guestName} onChange={(e) => setGuestName(e.target.value)} maxLength={40} required placeholder="What should I call you?" /></label>
              <label>Your message<textarea value={guestMessage} onChange={(e) => setGuestMessage(e.target.value)} maxLength={240} required placeholder="Leave a kind note or thought…" rows={3} /></label>
              <button className="button button-primary" type="submit">Preview submission <Send size={15} /></button>
              {guestNotice && <p className="form-note"><CheckCircle2 size={15} /> {guestNotice}</p>}
            </form>
          </div>
        </Section>

        <section id="contact" className="contact-section section-wrap">
          <div className="contact-top">
            <div><p className="eyebrow">Say Hello</p><h2>Have an idea?<br /><span>Let's talk.</span></h2></div>
            <p className="contact-intro">Whether it's a project, a technical conversation or a chance to collaborate, I'd be glad to hear from you.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github /><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /><span><small>LINKEDIN</small>Let's connect professionally</span><ArrowUpRight /></a>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-two">
                <label>Name<input name="name" required placeholder="Your name" /></label>
                <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              </div>
              <label>Subject<input name="subject" required placeholder="What's this about?" /></label>
              <label>Message<textarea name="message" required rows={4} placeholder="Tell me a little about it…" /></label>
              <button className="button button-primary" type="submit">Open email draft <ArrowUpRight size={16} /></button>
              {contactSent && <p className="form-note">Your email app should open with a draft. If it doesn't, email me directly.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a href="#home" className="brand">NN<span>.</span></a>
        <p>Designed with curiosity. Built with code.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} Nikhil Namdeo. Keep learning, keep building.</small>
      </footer>
    </div>
  );
}

export default App;
