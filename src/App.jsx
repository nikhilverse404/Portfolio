import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Instagram, Mail, MapPin,
  Code2, CodeXml, GraduationCap, Lightbulb, Braces, ExternalLink, Send, Sparkles,
  CheckCircle2, BookOpen, Menu, Globe2
} from "lucide-react";
import Navbar from "./components/Navbar";
import { Section } from "./components/Section";
import Terminal from "./components/Terminal";
import GitHub from "./components/GitHub";
import Skills from "./components/Skills";
import "./components/ascii-portrait";
import JourneyTimeline from "./components/JourneyTimeline";
import "./components/About.css";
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
              <p className="large-copy">I'm Nikhil, a Computer Science and Engineering student who enjoys exploring the space between creativity and technology.</p>
              <p className="body-copy">What started as curiosity about how websites work has grown into a genuine interest in building them. I spend my time experimenting with code, exploring new technologies, and figuring things out through trial and error. There's still a lot I want to learn, and that's one of the things I enjoy most about this journey.</p>
              <div className="about-info-row" aria-label="Personal information">
                <div className="about-info-item">
                  <span className="about-info-icon" aria-hidden="true">
                    <MapPin size={19} strokeWidth={1.65} />
                  </span>
                  <div className="about-info-text">
                    <span className="about-info-label">Location</span>
                    <span className="about-info-value">Jabalpur, India</span>
                  </div>
                </div>
                <span className="about-info-divider" aria-hidden="true" />
                <div className="about-info-item">
                  <span className="about-info-icon" aria-hidden="true">
                    <GraduationCap size={19} strokeWidth={1.65} />
                  </span>
                  <div className="about-info-text">
                    <span className="about-info-label">Education</span>
                    <span className="about-info-value">B.Tech CSE</span>
                  </div>
                </div>
                <span className="about-info-divider" aria-hidden="true" />
                <div className="about-info-item">
                  <span className="about-info-icon" aria-hidden="true">
                    <CodeXml size={19} strokeWidth={1.65} />
                  </span>
                  <div className="about-info-text">
                    <span className="about-info-label">Current focus</span>
                    <span className="about-info-value">Web Development</span>
                  </div>
                </div>
              </div>
              <a className="text-link about-journey-link" href="#journey">Explore my journey <ArrowUpRight size={15} /></a>
            </div>
            <div className="identity-grid">
              <div className="identity-card"><GraduationCap /><span>01</span><h3>Student</h3><p>I like understanding why something works, even when the answer takes me beyond what's taught in the classroom.</p></div>
              <div className="identity-card"><CodeXml /><span>02</span><h3>Developer</h3><p>There's something satisfying about seeing an idea that once existed in my head finally work on a screen.</p></div>
              <div className="identity-card"><Lightbulb /><span>03</span><h3>Explorer</h3><p>Sometimes a random question leads me to a new technology, an unexpected experiment, or my next project.</p></div>
              <div className="identity-card"><Braces /><span>04</span><h3>Problem Solver</h3><p>I enjoy taking complicated problems apart, understanding the smaller pieces, and gradually putting everything together.</p></div>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="Skills" title="What I'm learning & using." description="The languages, frameworks, and tools I use to bring ideas to life, along with a few I'm currently getting to know.">
          <Skills />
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

        <Section id="journey" eyebrow="Journey" title="The journey so far." description="The moments, experiments, and small victories that have shaped the developer I'm becoming.">
          <JourneyTimeline items={journey} />
        </Section>

        <Section id="terminal" eyebrow="Terminal" title="Prefer the command line?" description="A little playground for the curious. Type a command or choose one below to explore my portfolio differently.">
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
            <div><span className="eyebrow">GUESTBOOK</span><h3>Thanks for visiting.</h3><p className="body-copy">If something here sparked an idea, leave a short note. This form is currently a front-end preview.</p></div>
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
