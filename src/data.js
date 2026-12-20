export const profile = {
  name: "Nikhil Namdeo",
  initials: "NN",
  headline: "Student. Developer. Problem Solver.",
  intro:
    "I'm a Computer Science student who enjoys exploring technology, building useful things, and turning ideas into digital experiences.",
  email: "codesofn@gmail.com",
  github: "https://github.com/nikhilverse404",
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || "nikhilverse404",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/",
  instagram: "https://www.instagram.com/YOUR_INSTAGRAM_USERNAME/",
  location: "India",
};

export const skills = [
  { group: "Programming", items: ["C", "C++", "JavaScript"] },
  { group: "Frontend", items: ["HTML", "CSS", "React", "Tailwind CSS"] },
  { group: "Tools", items: ["VS Code", "Git", "GitHub"] },
  { group: "Currently exploring", items: ["Node.js", "Express", "SQL", "Python"] },
];

export const projects = [
  {
    number: "01",
    title: "Smart Inspection Management",
    category: "Web application",
    description:
      "A concept for a platform that supports transparent inspection workflows and randomized inspector assignments.",
    tags: ["React", "JavaScript", "UI/UX"],
    status: "In development",
    href: "",
    github: "",
    featured: true,
  },
  {
    number: "02",
    title: "Personal Portfolio",
    category: "Personal brand",
    description:
      "A responsive home for my projects, technical interests, learning journey and ideas.",
    tags: ["React", "Tailwind CSS", "Motion"],
    status: "Building",
    href: "",
    github: "",
    featured: true,
  },
  {
    number: "03",
    title: "Website Session Insights",
    category: "Analytics concept",
    description:
      "A consent-based analytics concept that summarizes page views and selected interactions after a website session.",
    tags: ["JavaScript", "Analytics", "Telegram"],
    status: "Exploring",
    href: "",
    github: "",
    featured: false,
  },
];

export const journey = [
  {
    date: "The beginning",
    title: "Started my CSE journey",
    description:
      "Began my Bachelor of Technology journey in Computer Science and Engineering.",
    state: "current",
  },
  {
    date: "Learning by building",
    title: "Exploring programming",
    description:
      "Working through programming fundamentals and learning how to approach problems step by step.",
    state: "current",
  },
  {
    date: "First real projects",
    title: "Turning ideas into applications",
    description:
      "Experimenting with web development and building projects that solve practical problems.",
    state: "next",
  },
  {
    date: "What's ahead",
    title: "Growing as an engineer",
    description:
      "Deepening my skills in software development, data structures, collaboration and product thinking.",
    state: "next",
  },
];

export const articles = [
  {
    date: "Coming soon",
    category: "Learning notes",
    title: "What I'm learning while building my first portfolio",
    description:
      "A place for practical lessons, small discoveries and the things I learn while creating.",
    read: "Draft idea",
  },
  {
    date: "Coming soon",
    category: "Web development",
    title: "From an idea to a working web project",
    description:
      "Notes on breaking a project into smaller tasks, choosing tools and iterating on feedback.",
    read: "Draft idea",
  },
  {
    date: "Coming soon",
    category: "Problem solving",
    title: "Learning to think like a programmer",
    description:
      "How fundamentals, curiosity and consistent practice shape a developer's mindset.",
    read: "Draft idea",
  },
];
