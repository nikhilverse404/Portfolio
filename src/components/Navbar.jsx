import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Notes", "#notes"],
  ["Contact", "#contact"],
];

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a href="#home" className="brand" aria-label="Nikhil Namdeo home">
        NN<span>.</span>
      </a>
      <nav className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={14} />
        </a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </header>
  );
}
