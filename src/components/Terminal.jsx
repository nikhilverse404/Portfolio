import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Terminal as TerminalIcon,
  Maximize2,
  Minimize2,
  Trash2,
  ArrowUpRight,
  Copy,
  Check,
  ChevronRight,
} from "lucide-react";
import {
  TERMINAL_CONFIG,
  WELCOME_SEGMENTS,
  getAutocompleteMatches,
  resolveTerminalCommand,
} from "./terminalCommands";
import { MatrixRain, ParticleBurst } from "./TerminalEffects";
import "./Terminal.css";

function PromptPrefix() {
  return (
    <span className="term-prompt-label">
      <span className="term-prompt-user">{TERMINAL_CONFIG.userHost}</span>
      <span className="term-prompt-sep">:~$</span>
    </span>
  );
}

const WELCOME_FULL_TEXT = WELCOME_SEGMENTS.map((seg) => seg.text).join("\n");
const WELCOME_TOTAL_CHARS = WELCOME_FULL_TEXT.length;
const COFFEE_FRAMES = ["|", "/", "-", "\\"];

export default function Terminal() {
  const prefersReducedMotion = useReducedMotion();

  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const hasPlayedWelcomeRef = useRef(false);
  const welcomeTimerRef = useRef(null);
  const autoTypeTimerRef = useRef(null);
  const autoTypeExecTimerRef = useRef(null);
  const coffeeTimerRef = useRef(null);
  const coffeeDoneTimerRef = useRef(null);
  const idCounterRef = useRef(1);
  const lastQuoteIdxRef = useRef(-1);

  const [input, setInput] = useState("");
  const [inputFocused, setInputFocused] = useState(false);
  const [caretAtEnd, setCaretAtEnd] = useState(true);
  const [entries, setEntries] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [draftBeforeHistory, setDraftBeforeHistory] = useState("");
  const [autocompleteList, setAutocompleteList] = useState([]);

  const [showWelcome, setShowWelcome] = useState(true);
  const [typedCount, setTypedCount] = useState(prefersReducedMotion ? WELCOME_TOTAL_CHARS : 0);
  const [welcomeStarted, setWelcomeStarted] = useState(false);

  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isAutoTyping, setIsAutoTyping] = useState(false);
  const [particlesActive, setParticlesActive] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [coffeeFrame, setCoffeeFrame] = useState(0);

  const nextId = () => {
    idCounterRef.current += 1;
    return idCounterRef.current;
  };

  // Start welcome typing animation once per page load when terminal enters view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || hasPlayedWelcomeRef.current) return undefined;

    const observer = new IntersectionObserver(
      (obsEntries) => {
        if (obsEntries.some((entry) => entry.isIntersecting)) {
          hasPlayedWelcomeRef.current = true;
          setWelcomeStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!welcomeStarted || prefersReducedMotion) return undefined;
    if (typedCount >= WELCOME_TOTAL_CHARS) return undefined;

    welcomeTimerRef.current = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + 1 >= WELCOME_TOTAL_CHARS) {
          window.clearInterval(welcomeTimerRef.current);
          welcomeTimerRef.current = null;
          return WELCOME_TOTAL_CHARS;
        }
        return prev + 1;
      });
    }, TERMINAL_CONFIG.typingSpeedMs);

    return () => {
      if (welcomeTimerRef.current) {
        window.clearInterval(welcomeTimerRef.current);
        welcomeTimerRef.current = null;
      }
    };
    // Run only when typing begins; interval cleans itself up at completion.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [welcomeStarted, prefersReducedMotion]);

  const skipWelcomeTyping = useCallback(() => {
    if (welcomeTimerRef.current) {
      window.clearInterval(welcomeTimerRef.current);
      welcomeTimerRef.current = null;
    }
    setTypedCount(WELCOME_TOTAL_CHARS);
  }, []);

  // Scroll only the internal terminal body container (never the page)
  useEffect(() => {
    const body = bodyRef.current;
    if (!body || minimized) return;
    body.scrollTop = body.scrollHeight;
  }, [entries, typedCount, autocompleteList, minimized]);

  // Global Escape handler only when expanded or matrix effect is running
  useEffect(() => {
    if (!expanded && !matrixActive && !particlesActive) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (matrixActive) {
          setMatrixActive(false);
        } else if (particlesActive) {
          setParticlesActive(false);
        } else if (expanded) {
          setExpanded(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded, matrixActive, particlesActive]);

  // Lock background page scroll while terminal is expanded
  useEffect(() => {
    if (!expanded) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [expanded]);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      if (welcomeTimerRef.current) window.clearInterval(welcomeTimerRef.current);
      if (autoTypeTimerRef.current) window.clearInterval(autoTypeTimerRef.current);
      if (autoTypeExecTimerRef.current) window.clearTimeout(autoTypeExecTimerRef.current);
      if (coffeeTimerRef.current) window.clearInterval(coffeeTimerRef.current);
      if (coffeeDoneTimerRef.current) window.clearTimeout(coffeeDoneTimerRef.current);
    };
  }, []);

  // Animate brewing spinner while any coffee entry is pending
  const hasBrewingCoffee = useMemo(
    () => entries.some((entry) => entry.payload?.kind === "coffee" && entry.payload.brewing),
    [entries]
  );

  useEffect(() => {
    if (!hasBrewingCoffee) {
      if (coffeeTimerRef.current) {
        window.clearInterval(coffeeTimerRef.current);
        coffeeTimerRef.current = null;
      }
      return undefined;
    }
    coffeeTimerRef.current = window.setInterval(() => {
      setCoffeeFrame((prev) => (prev + 1) % COFFEE_FRAMES.length);
    }, 120);
    return () => {
      if (coffeeTimerRef.current) {
        window.clearInterval(coffeeTimerRef.current);
        coffeeTimerRef.current = null;
      }
    };
  }, [hasBrewingCoffee]);

  const focusInput = useCallback(() => {
    if (minimized) return;
    window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 0);
  }, [minimized]);

  const clearTerminal = useCallback(() => {
    skipWelcomeTyping();
    setShowWelcome(false);
    setEntries([]);
    setAutocompleteList([]);
    setMatrixActive(false);
    setParticlesActive(false);
    setInput("");
    setHistoryCursor(-1);
    focusInput();
  }, [skipWelcomeTyping, focusInput]);

  const checkResumeAvailability = useCallback(async (entryId, url) => {
    try {
      const response = await fetch(url, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";
      const available = response.ok && contentType.toLowerCase().includes("pdf");
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === entryId
            ? {
                ...entry,
                payload: {
                  ...entry.payload,
                  checking: false,
                  available,
                },
              }
            : entry
        )
      );
    } catch {
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === entryId
            ? {
                ...entry,
                payload: {
                  ...entry.payload,
                  checking: false,
                  available: false,
                },
              }
            : entry
        )
      );
    }
  }, []);

  const executeCommand = useCallback(
    (rawValue) => {
      skipWelcomeTyping();
      const trimmed = rawValue.trim();
      if (!trimmed) return;

      const lower = trimmed.toLowerCase();
      setAutocompleteList([]);
      setInput("");
      setHistoryCursor(-1);
      setDraftBeforeHistory("");

      setCommandHistory((prev) => [...prev, trimmed]);

      if (lower === "clear") {
        setShowWelcome(false);
        setEntries([]);
        setMatrixActive(false);
        setParticlesActive(false);
        return;
      }

      const payload = resolveTerminalCommand(trimmed, {
        sessionHistory: [...commandHistory, trimmed],
        lastQuoteIndex: lastQuoteIdxRef.current,
      });

      if (payload.kind === "quote" && typeof payload.quoteIndex === "number") {
        lastQuoteIdxRef.current = payload.quoteIndex;
      }

      const entryId = nextId();

      if (payload.kind === "coffee") {
        setEntries((prev) => [
          ...prev,
          { id: entryId, command: trimmed, payload: { kind: "coffee", brewing: true } },
        ]);
        coffeeDoneTimerRef.current = window.setTimeout(() => {
          setEntries((prev) =>
            prev.map((item) =>
              item.id === entryId
                ? { ...item, payload: { kind: "coffee", brewing: false } }
                : item
            )
          );
        }, prefersReducedMotion ? 200 : 1200);
        return;
      }

      if (payload.kind === "resume") {
        setEntries((prev) => [
          ...prev,
          {
            id: entryId,
            command: trimmed,
            payload: { ...payload, checking: true, available: false },
          },
        ]);
        checkResumeAvailability(entryId, payload.url);
        return;
      }

      setEntries((prev) => [...prev, { id: entryId, command: trimmed, payload }]);

      if (payload.effect === "particles") {
        setParticlesActive(true);
      } else if (payload.effect === "matrix") {
        setMatrixActive(true);
      }
    },
    [commandHistory, skipWelcomeTyping, prefersReducedMotion, checkResumeAvailability]
  );

  const runSuggestedCommand = useCallback(
    (cmd) => {
      if (isAutoTyping) return;
      skipWelcomeTyping();
      setMinimized(false);
      setAutocompleteList([]);

      if (prefersReducedMotion) {
        executeCommand(cmd);
        focusInput();
        return;
      }

      setIsAutoTyping(true);
      setInput("");
      let idx = 0;

      autoTypeTimerRef.current = window.setInterval(() => {
        idx += 1;
        setInput(cmd.slice(0, idx));
        if (idx >= cmd.length) {
          window.clearInterval(autoTypeTimerRef.current);
          autoTypeTimerRef.current = null;
          autoTypeExecTimerRef.current = window.setTimeout(() => {
            setIsAutoTyping(false);
            executeCommand(cmd);
            focusInput();
          }, 120);
        }
      }, 32);
    },
    [isAutoTyping, skipWelcomeTyping, prefersReducedMotion, executeCommand, focusInput]
  );

  const handleCopyEmail = useCallback((entryId, email) => {
    if (!email) return;
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedId(entryId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entryId ? null : prev));
    }, 1800);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAutoTyping) return;
    executeCommand(input);
  };

  const handleBodyClick = (e) => {
    skipWelcomeTyping();
    if (e.target.closest("a, button")) return;
    const selectedText = window.getSelection?.()?.toString();
    if (selectedText) return;
    focusInput();
  };

  const handleInputKeyDown = (e) => {
    skipWelcomeTyping();

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
      e.preventDefault();
      clearTerminal();
      return;
    }

    if (e.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      e.preventDefault();
      if (historyCursor === -1) {
        setDraftBeforeHistory(input);
        const idx = commandHistory.length - 1;
        setHistoryCursor(idx);
        setInput(commandHistory[idx]);
      } else if (historyCursor > 0) {
        const idx = historyCursor - 1;
        setHistoryCursor(idx);
        setInput(commandHistory[idx]);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      if (historyCursor === -1) return;
      e.preventDefault();
      if (historyCursor < commandHistory.length - 1) {
        const idx = historyCursor + 1;
        setHistoryCursor(idx);
        setInput(commandHistory[idx]);
      } else {
        setHistoryCursor(-1);
        setInput(draftBeforeHistory);
      }
      return;
    }

    if (e.key === "Tab") {
      const matches = getAutocompleteMatches(input);
      if (matches.length === 1) {
        e.preventDefault();
        setInput(matches[0]);
        setAutocompleteList([]);
      } else if (matches.length > 1) {
        e.preventDefault();
        setAutocompleteList(matches);
      }
    }
  };

  const syncCaretPosition = () => {
    const el = inputRef.current;
    if (!el) return;
    setCaretAtEnd(
      el.selectionStart === el.value.length && el.selectionEnd === el.value.length
    );
  };

  // Slice welcome message for smooth typing reveal
  const visibleWelcomeLines = useMemo(() => {
    let remaining = typedCount;
    return WELCOME_SEGMENTS.map((seg, i) => {
      if (remaining <= 0 && i > 0) return null;
      const sliceLen = Math.min(seg.text.length, Math.max(0, remaining));
      const text = seg.text.slice(0, sliceLen);
      // Account for newline separator between segments
      remaining -= seg.text.length + 1;
      return { ...seg, text };
    }).filter(Boolean);
  }, [typedCount]);

  const jumpToSection = (sectionId) => {
    setExpanded(false);
    const target = document.getElementById(sectionId);
    if (!target) return;
    const offset = window.innerWidth <= 900 ? 82 : 96;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const renderPayload = (entry) => {
    const p = entry.payload;
    switch (p.kind) {
      case "help":
        return (
          <div className="term-help-grid">
            {p.items.map((item) => (
              <div key={item.name} className="term-help-row">
                <span className="term-help-cmd">{item.name}</span>
                <span className="term-help-dash">— {item.description}</span>
              </div>
            ))}
          </div>
        );

      case "whoami":
        return (
          <>
            <p className="term-line term-line-title">{p.name}</p>
            <div className="term-section-block">
              {p.roles.map((line) => (
                <p key={line} className="term-line">{line}</p>
              ))}
            </div>
            <div className="term-section-block">
              {p.tagline.map((line) => (
                <p key={line} className="term-line term-line-muted">{line}</p>
              ))}
            </div>
          </>
        );

      case "about":
        return (
          <>
            {p.paragraphs.map((para, idx) => (
              <p key={idx} className={`term-line ${idx > 0 ? "term-section-block" : ""}`}>
                {para}
              </p>
            ))}
            <div className="term-inline-actions">
              <button
                type="button"
                className="term-link"
                onClick={() => jumpToSection("about")}
              >
                Go to About section <ArrowUpRight size={13} />
              </button>
            </div>
          </>
        );

      case "skills":
        return (
          <div>
            {p.categories.map((cat) => (
              <div key={cat.title} className="term-section-block">
                <p className="term-block-heading">{cat.title}</p>
                <p className="term-line term-line-muted">{cat.items.join(" • ")}</p>
              </div>
            ))}
          </div>
        );

      case "projects":
        return (
          <>
            {p.items.map((proj) => (
              <div key={proj.number} className="term-project-card">
                <div className="term-project-head">
                  <span className="term-project-title">
                    {proj.number}. {proj.title}
                  </span>
                  <span className="term-project-status">{proj.status}</span>
                </div>
                <p className="term-line term-line-muted">{proj.description}</p>
                <p className="term-project-tags">{proj.tags.join(" • ")}</p>
                {(proj.href || proj.github) && (
                  <div className="term-inline-actions">
                    {proj.href && (
                      <a href={proj.href} target="_blank" rel="noreferrer" className="term-link">
                        Live demo <ArrowUpRight size={13} />
                      </a>
                    )}
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noreferrer" className="term-link">
                        GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div className="term-inline-actions">
              <button
                type="button"
                className="term-link"
                onClick={() => jumpToSection("projects")}
              >
                Explore all projects <ArrowUpRight size={13} />
              </button>
            </div>
          </>
        );

      case "education":
        return (
          <div className="term-kv-grid">
            <div className="term-kv-row">
              <span className="term-kv-label">Degree:</span>
              <span>{p.info.degree}</span>
            </div>
            <div className="term-kv-row">
              <span className="term-kv-label">Branch:</span>
              <span>{p.info.branch}</span>
            </div>
            <div className="term-kv-row">
              <span className="term-kv-label">Current year:</span>
              <span>{p.info.currentYear}</span>
            </div>
            <div className="term-kv-row">
              <span className="term-kv-label">University:</span>
              <span>{p.info.university}</span>
            </div>
          </div>
        );

      case "journey":
        return (
          <>
            {p.items.map((item) => (
              <div key={item.title} className="term-journey-item">
                <p className="term-line">
                  <span className="term-prompt-user">{item.date}</span>
                  {" — "}
                  <span className="term-line-title">{item.title}</span>
                </p>
                <p className="term-line term-line-muted">{item.description}</p>
              </div>
            ))}
            <div className="term-inline-actions">
              <button
                type="button"
                className="term-link"
                onClick={() => jumpToSection("journey")}
              >
                Explore complete timeline <ArrowUpRight size={13} />
              </button>
            </div>
          </>
        );

      case "github":
        return (
          <>
            <p className="term-line">{p.message}</p>
            <div className="term-inline-actions">
              <a href={p.url} target="_blank" rel="noreferrer" className="term-link">
                @{p.username} — {p.url} <ArrowUpRight size={13} />
              </a>
            </div>
          </>
        );

      case "socials":
        return (
          <div className="term-kv-grid">
            {p.items.map((item) => (
              <div key={item.label} className="term-social-row">
                <span className="term-social-label">{item.label}</span>
                <a
                  href={item.value}
                  target={item.isMail ? undefined : "_blank"}
                  rel={item.isMail ? undefined : "noreferrer"}
                  className="term-link"
                >
                  {item.display} <ArrowUpRight size={13} />
                </a>
              </div>
            ))}
          </div>
        );

      case "contact":
        return (
          <>
            {p.lines.map((line) => (
              <p key={line} className="term-line">{line}</p>
            ))}
            <p className="term-line term-section-block">
              <span className="term-prompt-user">Email:</span>{" "}
              <a href={`mailto:${p.email}`} className="term-link">{p.email}</a>
            </p>
            <div className="term-inline-actions">
              <button
                type="button"
                className="term-chip-btn"
                onClick={() => handleCopyEmail(entry.id, p.email)}
              >
                {copiedId === entry.id ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedId === entry.id ? "Copied email!" : "Copy email"}</span>
              </button>
              <button
                type="button"
                className="term-link"
                onClick={() => jumpToSection("contact")}
              >
                Go to Contact section <ArrowUpRight size={13} />
              </button>
            </div>
          </>
        );

      case "resume":
        return (
          <>
            <p className="term-line">{p.message}</p>
            <div className="term-inline-actions">
              {p.checking ? (
                <span className="term-line-muted">Checking resume file…</span>
              ) : p.available ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="term-link">
                  View Resume <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="term-line-muted">
                  Resume PDF isn&apos;t uploaded yet. Check back soon or reach out via &apos;contact&apos;.
                </span>
              )}
            </div>
          </>
        );

      case "currently":
        return (
          <div>
            <div className="term-section-block">
              <p className="term-block-heading">Currently learning:</p>
              {p.status.learning.map((item) => (
                <p key={item} className="term-line term-line-muted">• {item}</p>
              ))}
            </div>
            <div className="term-section-block">
              <p className="term-block-heading">Currently building:</p>
              {p.status.building.map((item) => (
                <p key={item} className="term-line term-line-muted">• {item}</p>
              ))}
            </div>
            <div className="term-section-block">
              <p className="term-block-heading">Currently exploring:</p>
              {p.status.exploring.map((item) => (
                <p key={item} className="term-line term-line-muted">• {item}</p>
              ))}
            </div>
          </div>
        );

      case "history":
        return p.items.length === 0 ? (
          <p className="term-line term-line-muted">No commands entered yet.</p>
        ) : (
          <div className="term-kv-grid">
            {p.items.map((cmd, idx) => (
              <p key={`${cmd}-${idx}`} className="term-line">
                <span className="term-line-muted">{String(idx + 1).padStart(2, "0")}</span>
                {"  "}
                <span>{cmd}</span>
              </p>
            ))}
          </div>
        );

      case "quote":
        return <blockquote className="term-quote">{p.quote}</blockquote>;

      case "secret":
        return (
          <>
            {p.lines.map((line, idx) => (
              <p key={idx} className={`term-line ${idx > 0 ? "term-section-block" : "term-line-title"}`}>
                {line}
              </p>
            ))}
          </>
        );

      case "coffee":
        return p.brewing ? (
          <p className="term-line">
            <span className="term-coffee-spinner">{COFFEE_FRAMES[coffeeFrame]}</span> Brewing coffee...
          </p>
        ) : (
          <>
            <p className="term-line term-line-title">Coffee ready.</p>
            <p className="term-line">Energy restored.</p>
            <p className="term-line term-prompt-user">Back to building.</p>
          </>
        );

      case "hello":
        return (
          <>
            {p.lines.map((line, idx) => (
              <p key={idx} className="term-line">{line}</p>
            ))}
          </>
        );

      case "matrix":
        return (
          <p className="term-line term-prompt-user">
            Matrix rain activated for 5 seconds. Press Esc anytime to stop.
          </p>
        );

      case "error":
        return (
          <>
            <p className="term-line term-line-error">Command not found: {p.entered}</p>
            {p.suggestion ? (
              <p className="term-line term-line-muted">
                Did you mean{" "}
                <button
                  type="button"
                  className="term-link"
                  onClick={() => runSuggestedCommand(p.suggestion)}
                >
                  &apos;{p.suggestion}&apos;
                </button>
                ?
              </p>
            ) : (
              <p className="term-line term-line-muted">
                Type <span className="term-kw">&apos;help&apos;</span> to see available commands.
              </p>
            )}
          </>
        );

      case "text":
      default:
        return (
          <>
            {p.lines.map((line, idx) => (
              <p key={idx} className="term-line">{line}</p>
            ))}
          </>
        );
    }
  };

  const terminalShellNode = (
    <div
      className={`term-shell ${expanded ? "is-expanded" : ""}`}
      role="region"
      aria-label="Interactive developer terminal"
    >
        <div className="term-header">
          <div className="term-controls">
            <button
              type="button"
              className="term-dot-btn term-dot-red"
              onClick={clearTerminal}
              aria-label="Clear terminal output"
              title="Clear terminal output"
            />
            <button
              type="button"
              className="term-dot-btn term-dot-yellow"
              onClick={() => setMinimized((prev) => !prev)}
              aria-label={minimized ? "Restore terminal" : "Minimize terminal"}
              title={minimized ? "Restore terminal" : "Minimize terminal"}
            />
            <button
              type="button"
              className="term-dot-btn term-dot-green"
              onClick={() => {
                setMinimized(false);
                setExpanded((prev) => !prev);
              }}
              aria-label={expanded ? "Exit expanded terminal" : "Expand terminal"}
              title={expanded ? "Exit expanded mode" : "Toggle expanded mode"}
            />
          </div>

          <span className="term-title">
            <TerminalIcon size={14} strokeWidth={1.8} />
            <span>{TERMINAL_CONFIG.userHost} — terminal</span>
          </span>

          <div className="term-header-right">
            <span className="term-status">
              <span className="term-status-dot" aria-hidden="true" />
              <span className="term-status-text">Ready</span>
            </span>
            <button
              type="button"
              className="term-icon-action"
              onClick={() => {
                setMinimized(false);
                setExpanded((prev) => !prev);
              }}
              aria-label={expanded ? "Exit expanded terminal" : "Expand terminal"}
              title={expanded ? "Exit fullscreen" : "Expand terminal"}
            >
              {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button
              type="button"
              className="term-icon-action"
              onClick={clearTerminal}
              aria-label="Clear terminal"
              title="Clear terminal"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {minimized ? (
            <motion.div
              key="minimized"
              className="term-minimized-note"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.18 }}
            >
              <span>Terminal minimized.</span>
              <button
                type="button"
                className="term-restore-btn"
                onClick={() => setMinimized(false)}
              >
                Restore
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="body"
              className="term-body-wrap"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
            >
              <ParticleBurst
                active={particlesActive}
                reducedMotion={Boolean(prefersReducedMotion)}
                onComplete={() => setParticlesActive(false)}
              />
              <MatrixRain
                active={matrixActive}
                reducedMotion={Boolean(prefersReducedMotion)}
                onComplete={() => setMatrixActive(false)}
              />

              <div
                ref={bodyRef}
                className="term-body"
                onClick={handleBodyClick}
                aria-live="polite"
                aria-relevant="additions text"
              >
                {showWelcome && (
                  <div className="term-welcome">
                    {visibleWelcomeLines.map((seg, i) => {
                      if (seg.kind === "blank") {
                        return <div key={i} className="term-welcome-line" aria-hidden="true" />;
                      }
                      if (seg.kind === "prompt") {
                        return (
                          <p key={i} className="term-welcome-line">
                            <span className="term-prompt-user">{seg.text.replace(":~$", "")}</span>
                            {seg.text.endsWith(":~$") && <span className="term-prompt-sep">:~$</span>}
                          </p>
                        );
                      }
                      if (seg.kind === "hint" && seg.text.includes("'help'")) {
                        const [before, after] = seg.text.split("'help'");
                        return (
                          <p key={i} className="term-welcome-line term-welcome-hint">
                            {before}
                            <span className="term-kw">&apos;help&apos;</span>
                            {after}
                          </p>
                        );
                      }
                      return (
                        <p
                          key={i}
                          className={`term-welcome-line ${
                            seg.kind === "title" ? "term-welcome-title" : "term-welcome-muted"
                          }`}
                        >
                          {seg.text}
                        </p>
                      );
                    })}
                  </div>
                )}

                {entries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    className="term-entry"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }}
                  >
                    <div className="term-entry-cmd">
                      <PromptPrefix />
                      <span>{entry.command}</span>
                    </div>
                    <div className="term-entry-output">{renderPayload(entry)}</div>
                  </motion.div>
                ))}

                <form onSubmit={handleSubmit} className="term-input-form">
                  <label htmlFor="portfolio-terminal-input" className="term-prompt-label">
                    <span className="term-prompt-user">{TERMINAL_CONFIG.userHost}</span>
                    <span className="term-prompt-sep">:~$</span>
                  </label>

                  <div className="term-input-stage">
                    <input
                      ref={inputRef}
                      id="portfolio-terminal-input"
                      type="text"
                      className={`term-input ${inputFocused && caretAtEnd ? "hide-native-caret" : ""}`}
                      value={input}
                      onChange={(e) => {
                        skipWelcomeTyping();
                        setInput(e.target.value);
                        setHistoryCursor(-1);
                        setAutocompleteList([]);
                        syncCaretPosition();
                      }}
                      onKeyDown={handleInputKeyDown}
                      onKeyUp={syncCaretPosition}
                      onClick={syncCaretPosition}
                      onFocus={() => {
                        setInputFocused(true);
                        syncCaretPosition();
                      }}
                      onBlur={() => setInputFocused(false)}
                      placeholder="type a command..."
                      autoComplete="off"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      aria-label="Terminal command input"
                    />
                    {inputFocused && caretAtEnd && (
                      <div className="term-cursor-layer" aria-hidden="true">
                        <span className="term-cursor-spacer">{input}</span>
                        <span className="term-block-cursor" />
                      </div>
                    )}
                  </div>

                  <button type="submit" className="term-run-btn" disabled={isAutoTyping}>
                    Run
                  </button>
                </form>

                {autocompleteList.length > 1 && (
                  <div className="term-autocomplete" aria-label="Autocomplete suggestions">
                    {autocompleteList.map((match) => (
                      <button
                        key={match}
                        type="button"
                        className="term-auto-pill"
                        onClick={() => {
                          setInput(match);
                          setAutocompleteList([]);
                          focusInput();
                        }}
                      >
                        {match}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );

  return (
    <motion.div
      ref={rootRef}
      className="term-root"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: "easeOut" }}
    >
      {expanded && typeof document !== "undefined" ? (
        <>
          <div
            className="term-shell-placeholder"
            style={{ minHeight: "408px" }}
            aria-hidden="true"
          />
          {createPortal(
            <>
              <div
                className="term-expanded-backdrop"
                onClick={() => setExpanded(false)}
                aria-hidden="true"
              />
              {terminalShellNode}
            </>,
            document.body
          )}
        </>
      ) : (
        terminalShellNode
      )}

      <div className="term-suggestions-bar">
        <p className="term-suggestions-label">Try a command</p>
        <div className="term-suggestions-list">
          {TERMINAL_CONFIG.suggestions.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="term-suggestion-pill"
              disabled={isAutoTyping}
              onClick={() => runSuggestedCommand(cmd)}
            >
              <ChevronRight size={13} aria-hidden="true" />
              <span>{cmd}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
