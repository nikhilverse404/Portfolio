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
    title: "Starting my CSE journey",
    description:
      "Stepping into Computer Science and Engineering was the beginning of a new chapter for me. I was curious about how technology worked and excited to discover what I could create with it.",
    status: "completed",
    link: null,
  },
  {
    date: "First lines of code",
    title: "Writing my first programs",
    description:
      "From printing my first Hello World to spending hours understanding why a few lines of code wouldn't work, I slowly started developing a programmer's mindset through C and C++.",
    status: "completed",
    link: null,
  },
  {
    date: "Discovering the web",
    title: "Discovering web development",
    description:
      "Seeing something I wrote in a code editor come to life in a browser changed the way I looked at programming. That's when I started exploring HTML, CSS and JavaScript.",
    status: "completed",
    link: null,
  },
  {
    date: "Real-world challenges",
    title: "Exploring real-world problems",
    description:
      "Working on a random inspection assignment system idea for Smart India Hackathon introduced me to a different side of development, where teamwork, research and problem-solving come together.",
    status: "completed",
    link: null,
  },
  {
    date: "Personal projects",
    title: "Building my digital identity",
    description:
      "Creating this portfolio became a learning experience of its own. From experimenting with React to refining the smallest interactions, I discovered how much I enjoy combining design with development.",
    status: "completed",
    link: null,
  },
  {
    date: "Present",
    title: "Growing as an engineer",
    description:
      "Right now, I'm strengthening my programming fundamentals, exploring backend development and learning how to build more complete applications. There's still so much I want to discover.",
    status: "current",
    link: null,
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
