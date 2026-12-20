import { motion, useReducedMotion } from "framer-motion";
import { CodeXml, PanelsTopLeft, Wrench, Compass, Database } from "lucide-react";
import {
  siC,
  siCplusplus,
  siJavascript,
  siHtml5,
  siReact,
  siTailwindcss,
  siGit,
  siGithub,
  siNodedotjs,
  siExpress,
  siPython,
} from "simple-icons";
import "./Skills.css";

// Official CSS3 and VS Code paths (24x24 viewBox) for badges removed/renamed in Simple Icons v14+
const CSS3_PATH =
  "M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z";

const VSCODE_PATH =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

function BrandSvg({ path }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/**
 * Structured skill categories and technology badges.
 * Add, remove, or reorder skills right here without modifying the layout code.
 */
export const SKILL_CATEGORIES = [
  {
    number: "01",
    title: "Programming",
    description: "The fundamentals that help me think logically and solve problems.",
    Icon: CodeXml,
    items: [
      { name: "C", brandColor: "#A8B9CC", svgPath: siC.path },
      { name: "C++", brandColor: "#659AD2", svgPath: siCplusplus.path },
      { name: "JavaScript", brandColor: "#F7DF1E", svgPath: siJavascript.path },
    ],
  },
  {
    number: "02",
    title: "Frontend",
    description: "The tools I use to create responsive and interactive web experiences.",
    Icon: PanelsTopLeft,
    items: [
      { name: "HTML5", brandColor: "#E34F26", svgPath: siHtml5.path },
      { name: "CSS3", brandColor: "#1572B6", svgPath: CSS3_PATH },
      { name: "React", brandColor: "#61DAFB", svgPath: siReact.path },
      { name: "Tailwind CSS", brandColor: "#06B6D4", svgPath: siTailwindcss.path },
    ],
  },
  {
    number: "03",
    title: "Tools",
    description: "The everyday essentials behind my development workflow.",
    Icon: Wrench,
    items: [
      { name: "VS Code", brandColor: "#007ACC", svgPath: VSCODE_PATH },
      { name: "Git", brandColor: "#F05032", svgPath: siGit.path },
      { name: "GitHub", brandColor: "#FFFFFF", svgPath: siGithub.path },
    ],
  },
  {
    number: "04",
    title: "Currently exploring",
    description: "Technologies I'm experimenting with as I expand my skills.",
    Icon: Compass,
    activePulse: true,
    items: [
      { name: "Node.js", brandColor: "#5FA04E", svgPath: siNodedotjs.path },
      { name: "Express.js", brandColor: "#FFFFFF", svgPath: siExpress.path },
      { name: "SQL", brandColor: "#7DD3FC", LucideIcon: Database },
      { name: "Python", brandColor: "#FFD43B", svgPath: siPython.path },
    ],
  },
];

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="skills-grid-v2">
      {SKILL_CATEGORIES.map((category, index) => {
        const CategoryIcon = category.Icon;
        return (
          <motion.div
            key={category.title}
            className="skills-card-motion"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: index * 0.09, ease: "easeOut" }
            }
          >
            <article className="skills-card-v2">
              <div className="skills-card-header">
                <span className="skills-card-num">{category.number}</span>
                <span className="skills-card-icon" aria-hidden="true">
                  <CategoryIcon size={24} strokeWidth={1.65} />
                </span>
              </div>

              <div className="skills-card-title-row">
                <h3 className="skills-card-title">{category.title}</h3>
                {category.activePulse && (
                  <span className="skills-pulse-dot" aria-label="Actively learning" />
                )}
              </div>

              <p className="skills-card-desc">{category.description}</p>

              <div className="skills-badges-wrap">
                {category.items.map((tech) => {
                  const IconComponent = tech.LucideIcon;
                  return (
                    <span
                      key={tech.name}
                      className="skills-badge"
                      style={{ "--brand-color": tech.brandColor }}
                      tabIndex={0}
                    >
                      <span className="skills-badge-icon" aria-hidden="true">
                        {IconComponent ? (
                          <IconComponent size={18} strokeWidth={1.65} />
                        ) : (
                          <BrandSvg path={tech.svgPath} />
                        )}
                      </span>
                      <span className="skills-badge-label">{tech.name}</span>
                    </span>
                  );
                })}
              </div>
            </article>
          </motion.div>
        );
      })}
    </div>
  );
}
