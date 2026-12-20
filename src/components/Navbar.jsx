import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search, CornerDownLeft } from "lucide-react";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

const PALETTE_ITEMS = [
  { id: "home", label: "Home", description: "Hero & introduction", type: "Section" },
  { id: "about", label: "About", description: "Student, developer, explorer & problem solver", type: "Section" },
  { id: "skills", label: "Skills", description: "Languages, frontend tools & tech stack", type: "Section" },
  { id: "projects", label: "Projects", description: "Selected builds & concepts", type: "Section" },
  { id: "github", label: "GitHub", description: "Public repositories & stats", type: "Section" },
  { id: "journey", label: "Journey", description: "Learning milestones & progress", type: "Section" },
  { id: "terminal", label: "Terminal", description: "Interactive portfolio CLI", type: "Section" },
  { id: "notes", label: "Notes", description: "Technical writing & discoveries", type: "Section" },
  { id: "guestbook", label: "Guestbook", description: "Leave a short note", type: "Section" },
  { id: "contact", label: "Contact", description: "Email & social links", type: "Section" },
  { id: "resume", label: "Resume", description: "Open resume PDF in a new tab", type: "Action", href: "/resume.pdf" },
];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const navRootRef = useRef(null);
  const searchInputRef = useRef(null);

  const scrollToSection = useCallback((id) => {
    setActiveId(id);
    setMobileOpen(false);
    setPaletteOpen(false);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      window.history.replaceState(null, "", "#home");
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const navOffset = window.innerWidth <= 900 ? 82 : 96;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
    window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  }, [prefersReducedMotion]);

  // Track scroll depth (> 80px) for glass opacity and height transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      if (window.scrollY < 40) {
        setActiveId("home");
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveId("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const visibleRatios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestRatio = 0;
        for (const item of NAV_ITEMS) {
          const ratio = visibleRatios.get(item.id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
          }
        }
        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile dropdown when clicking outside
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onPointerDown = (e) => {
      if (navRootRef.current && !navRootRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobileOpen]);

  // Global keyboard shortcuts: Ctrl+K / Cmd+K and Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Reset & focus search input when command palette opens
  useEffect(() => {
    if (!paletteOpen) return undefined;
    setQuery("");
    setSelectedIndex(0);
    const id = window.setTimeout(() => searchInputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [paletteOpen]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS;
    return PALETTE_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const activatePaletteItem = useCallback((item) => {
    if (!item) return;
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      setPaletteOpen(false);
      return;
    }
    scrollToSection(item.id);
  }, [scrollToSection]);

  const onPaletteKeyDown = (e) => {
    if (filteredItems.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      activatePaletteItem(filteredItems[selectedIndex]);
    }
  };

  return (
    <>
      <div className="fnav-anchor" ref={navRootRef}>
        <motion.header
          className={`fnav-pill ${scrolled ? "is-scrolled" : ""}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
        >
          <a
            href="#home"
            className="fnav-logo"
            aria-label="Nikhil Namdeo home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            NN<span className="fnav-logo-dot">.</span>
          </a>

          <nav className="fnav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`fnav-link ${isActive ? "is-active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fnav-active-pill"
                      className="fnav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="fnav-link-text">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="fnav-actions">
            <button
              type="button"
              className="fnav-search-btn"
              onClick={() => {
                setMobileOpen(false);
                setPaletteOpen(true);
              }}
              aria-label="Open quick navigation search"
            >
              <Search size={17} strokeWidth={1.9} />
              <kbd className="fnav-kbd">Ctrl K</kbd>
            </button>

            <a
              className="fnav-resume-btn"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span>Resume</span>
              <ArrowUpRight size={15} strokeWidth={2.2} className="fnav-resume-arrow" />
            </a>

            <button
              type="button"
              className="fnav-hamburger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              <motion.span
                className="fnav-hamburger-line"
                animate={mobileOpen ? { y: 6.25, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.24, ease: "easeInOut" }}
              />
              <motion.span
                className="fnav-hamburger-line"
                animate={mobileOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.16 }}
              />
              <motion.span
                className="fnav-hamburger-line"
                animate={mobileOpen ? { y: -6.25, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.24, ease: "easeInOut" }}
              />
            </button>
          </div>
        </motion.header>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="fnav-mobile-dropdown"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`fnav-mobile-link ${isActive ? "is-active" : ""}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.2, delay: idx * 0.04 }
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="fnav-mobile-dot" aria-hidden="true" />}
                  </motion.a>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            className="fnav-palette-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.18 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setPaletteOpen(false);
            }}
          >
            <motion.div
              className="fnav-palette-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Quick navigation command palette"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
            >
              <div className="fnav-palette-input-row">
                <Search size={17} />
                <input
                  ref={searchInputRef}
                  type="text"
                  className="fnav-palette-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onPaletteKeyDown}
                  placeholder="Jump to a section or open Resume..."
                  aria-label="Search sections"
                />
                <button
                  type="button"
                  className="fnav-palette-esc"
                  onClick={() => setPaletteOpen(false)}
                >
                  ESC
                </button>
              </div>

              <div className="fnav-palette-list" role="listbox">
                {filteredItems.length === 0 ? (
                  <div className="fnav-palette-empty">No matching sections found.</div>
                ) : (
                  filteredItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={idx === selectedIndex}
                      className={`fnav-palette-item ${idx === selectedIndex ? "is-selected" : ""}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => activatePaletteItem(item)}
                    >
                      <div className="fnav-palette-item-main">
                        <span className="fnav-palette-item-title">{item.label}</span>
                        <span className="fnav-palette-item-desc">{item.description}</span>
                      </div>
                      <span className="fnav-palette-item-tag">
                        {idx === selectedIndex ? <CornerDownLeft size={13} /> : item.type}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
