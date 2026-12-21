import { profile, projects, journey } from "../data";
import { SKILL_CATEGORIES } from "./Skills";

/**
 * Editable terminal theme palette (kept in sync with Terminal.css).
 */
export const TERMINAL_COLORS = {
  background: "#101216",
  header: "#191C21",
  primaryText: "#F5F5F5",
  secondaryText: "#A1A1AA",
  prompt: "#A7D8C2",
  highlight: "#6EE7B7",
  error: "#FCA5A5",
  border: "rgba(255, 255, 255, 0.10)",
};

/**
 * Editable general terminal configuration.
 */
export const TERMINAL_CONFIG = {
  userHost: "nikhil@portfolio",
  path: "~",
  resumeUrl: "/resume.pdf",
  typingSpeedMs: 24,
  suggestions: ["help", "whoami", "skills", "projects", "github", "contact", "secret"],
};

/**
 * Editable developer status panel displayed by the `currently` command.
 */
export const CURRENTLY_STATUS = {
  learning: ["Backend development", "Data structures and algorithms"],
  building: ["Personal developer portfolio"],
  exploring: ["Interactive web experiences", "Creative development"],
};

/**
 * Editable education metadata displayed by the `education` command.
 */
export const EDUCATION_INFO = {
  degree: "Bachelor of Technology",
  branch: "Computer Science and Engineering",
  currentYear: "Second Year",
  university: "RGPV",
};

/**
 * Original quotes pool displayed randomly by the `quote` command.
 */
export const QUOTES = [
  "Every bug is a lesson waiting to be understood.",
  "Small improvements eventually become meaningful progress.",
  "Curiosity is where every great project begins.",
  "Progress begins when you allow yourself to be a beginner.",
  "Some of the best lessons come from things that didn't work.",
  "A little progress today is still progress.",
];

/**
 * Standard commands shown in `help` and Tab autocomplete.
 */
export const HELP_COMMANDS = [
  { name: "whoami", description: "Know who I am" },
  { name: "about", description: "A little more about me" },
  { name: "skills", description: "Explore my technical skills" },
  { name: "projects", description: "View my projects" },
  { name: "education", description: "My educational background" },
  { name: "journey", description: "Explore my learning journey" },
  { name: "github", description: "Visit my GitHub" },
  { name: "socials", description: "Find me online" },
  { name: "contact", description: "Get in touch" },
  { name: "resume", description: "View my resume" },
  { name: "currently", description: "What I'm working on" },
  { name: "quote", description: "Get a random quote" },
  { name: "date", description: "Display current date and time" },
  { name: "history", description: "View command history" },
  { name: "secret", description: "Discover a hidden surprise" },
  { name: "clear", description: "Clear the terminal" },
];

export const VISIBLE_COMMAND_NAMES = ["help", ...HELP_COMMANDS.map((c) => c.name)];

/**
 * Hidden Easter-egg commands kept out of `help` for visitors to discover.
 */
export const HIDDEN_COMMANDS = ["coffee", "sudo", "hello", "motivation", "matrix"];

/**
 * Initial greeting lines played with typing animation once per page load.
 */
export const WELCOME_SEGMENTS = [
  { kind: "prompt", text: `${TERMINAL_CONFIG.userHost}:~$` },
  { kind: "blank", text: "" },
  { kind: "title", text: "Welcome to Nikhil's interactive terminal." },
  { kind: "blank", text: "" },
  { kind: "muted", text: "Computer Science Student" },
  { kind: "muted", text: "Web Developer | Problem Solver" },
  { kind: "blank", text: "" },
  { kind: "muted", text: "A different way to get to know me." },
  { kind: "blank", text: "" },
  { kind: "hint", text: "Type 'help' to discover available commands.", keyword: "help" },
];

/**
 * Helper to filter out placeholder social URLs so only real links are displayed.
 */
export function getConfiguredSocials() {
  const candidates = [
    { label: "GitHub", value: profile.github, display: profile.github },
    { label: "LinkedIn", value: profile.linkedin, display: profile.linkedin },
    { label: "Instagram", value: profile.instagram, display: profile.instagram },
    {
      label: "Email",
      value: profile.email ? `mailto:${profile.email}` : "",
      display: profile.email,
      isMail: true,
    },
  ];
  return candidates.filter((entry) => entry.value && !entry.value.includes("YOUR_"));
}

/**
 * Helper to compute edit distance for "Did you mean?" suggestions.
 */
function levenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const matrix = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (__, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

export function findClosestCommand(input) {
  const cleaned = input.trim().toLowerCase();
  if (!cleaned) return null;

  let best = null;
  let bestScore = Infinity;

  for (const name of VISIBLE_COMMAND_NAMES) {
    const dist = levenshtein(cleaned, name);
    const maxAllowed = name.length <= 4 ? 2 : 3;
    if (dist <= maxAllowed && dist < bestScore) {
      bestScore = dist;
      best = name;
    }
  }
  return best;
}

export function getAutocompleteMatches(input) {
  const cleaned = input.trim().toLowerCase();
  if (!cleaned) return [];
  return VISIBLE_COMMAND_NAMES.filter((name) => name.startsWith(cleaned));
}

export function formatIndianDateTime() {
  const now = new Date();
  const datePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);

  const timePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(now);

  return `${datePart} — ${timePart} IST (Asia/Kolkata)`;
}

/**
 * Pure command resolver returning structured output payloads.
 * Never executes shell commands, eval(), or arbitrary JS.
 */
export function resolveTerminalCommand(rawCommand, { sessionHistory, lastQuoteIndex }) {
  const command = rawCommand.trim().toLowerCase();

  switch (command) {
    case "help":
      return { kind: "help", items: HELP_COMMANDS };

    case "whoami":
      return {
        kind: "whoami",
        name: profile.name,
        roles: ["Computer Science Student.", "Web Developer.", "Problem Solver."],
        tagline: ["Curious by nature. Creative through code.", "Growing with every build."],
      };

    case "about":
      return {
        kind: "about",
        paragraphs: [
          "Hey, I'm Nikhil.",
          "I'm a second-year Computer Science and Engineering student who enjoys exploring the space between creativity and technology.",
          "I spend my time experimenting with code, building websites, and figuring things out through trial and error.",
          "There's still a lot I want to learn, and that's one of the things I enjoy most about this journey.",
        ],
      };

    case "skills":
      return {
        kind: "skills",
        categories: SKILL_CATEGORIES.map((cat) => ({
          title: cat.title,
          items: cat.items.map((tech) => tech.name),
        })),
      };

    case "projects":
      return {
        kind: "projects",
        items: projects,
      };

    case "education":
      return {
        kind: "education",
        info: EDUCATION_INFO,
      };

    case "journey":
      return {
        kind: "journey",
        items: journey,
      };

    case "github":
      return {
        kind: "github",
        username: profile.githubUsername || "nikhilverse404",
        url: profile.github,
        message: "Explore my projects, experiments and everything I'm learning along the way.",
      };

    case "socials":
      return {
        kind: "socials",
        items: getConfiguredSocials(),
      };

    case "contact":
      return {
        kind: "contact",
        email: profile.email,
        lines: [
          "Have an idea, an opportunity, or something interesting to share?",
          "I'd love to hear from you.",
        ],
      };

    case "resume":
      return {
        kind: "resume",
        url: TERMINAL_CONFIG.resumeUrl,
        message: "Here's a little more about my education, skills and experience.",
      };

    case "currently":
      return {
        kind: "currently",
        status: CURRENTLY_STATUS,
      };

    case "date":
      return {
        kind: "text",
        lines: [formatIndianDateTime()],
      };

    case "history":
      return {
        kind: "history",
        items: sessionHistory,
      };

    case "quote": {
      let nextIdx = Math.floor(Math.random() * QUOTES.length);
      if (QUOTES.length > 1 && nextIdx === lastQuoteIndex) {
        nextIdx = (nextIdx + 1) % QUOTES.length;
      }
      return {
        kind: "quote",
        quote: QUOTES[nextIdx],
        quoteIndex: nextIdx,
      };
    }

    case "secret":
      return {
        kind: "secret",
        lines: [
          "Congratulations! You found a hidden corner of my portfolio.",
          "Behind every working feature is a version that didn't work.",
          "Thanks for being curious. :)",
        ],
        effect: "particles",
      };

    case "coffee":
      return {
        kind: "coffee",
      };

    case "sudo":
      return {
        kind: "text",
        lines: ["Nice try.", "You are already the coolest visitor here."],
      };

    case "hello":
      return {
        kind: "hello",
        lines: [
          "Hey there! Thanks for stopping by.",
          "Try typing 'about' if you'd like to know more about me.",
        ],
      };

    case "motivation":
      return {
        kind: "quote",
        quote: "You don't need to know everything to start.\nYou just need to start.",
        quoteIndex: lastQuoteIndex,
      };

    case "matrix":
      return {
        kind: "matrix",
        effect: "matrix",
      };

    default:
      return {
        kind: "error",
        entered: rawCommand.trim(),
        suggestion: findClosestCommand(command),
      };
  }
}
