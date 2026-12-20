import { motion } from "framer-motion";

export function Section({ id, eyebrow, title, subtitle, description, children, className = "" }) {
  return (
    <section id={id} className={`section-wrap scroll-mt-24 ${className}`}>
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
        {description && <p className="section-description">{description}</p>}
      </motion.div>
      {children}
    </section>
  );
}
