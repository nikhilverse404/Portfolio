import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./JourneyTimeline.css";

/**
 * Scroll-driven minimal vertical timeline.
 * The mint-green progress line fills forward as the user scrolls down
 * and reverses naturally when scrolling back up.
 */
export default function JourneyTimeline({ items }) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const nodeRefs = useRef([]);
  const [metrics, setMetrics] = useState({ start: 10, span: 0, railX: 0, stops: [] });
  const [activeProgress, setActiveProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 72%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScale = prefersReducedMotion ? scrollYProgress : smoothProgress;

  useMotionValueEvent(lineScale, "change", (latest) => {
    setActiveProgress(latest);
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const measure = () => {
      const nodes = nodeRefs.current.filter(Boolean);
      if (nodes.length === 0) return;

      const containerRect = container.getBoundingClientRect();
      const firstRect = nodes[0].getBoundingClientRect();
      const railX = firstRect.left - containerRect.left + firstRect.width / 2;

      const centers = nodes.map((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top - containerRect.top + rect.height / 2;
      });

      const start = centers[0];
      const end = centers[centers.length - 1];
      const span = Math.max(0, end - start);
      const stops = centers.map((c) => (span > 0 ? (c - start) / span : 0));

      setMetrics({ start, span, railX, stops });
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);
    window.addEventListener("resize", measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [items.length]);

  const endTop = metrics.start + metrics.span;

  return (
    <div className="jrn-timeline" ref={containerRef}>
      {metrics.span > 0 && (
        <>
          <div
            className="jrn-rail-base"
            style={{
              left: `${metrics.railX}px`,
              top: `${metrics.start}px`,
              height: `${metrics.span}px`,
            }}
            aria-hidden="true"
          />
          <motion.div
            className="jrn-rail-fill"
            style={{
              left: `${metrics.railX}px`,
              top: `${metrics.start}px`,
              height: `${metrics.span}px`,
              scaleY: lineScale,
            }}
            aria-hidden="true"
          />
        </>
      )}

      {items.length > 0 && (
        <div
          className="jrn-rail-future"
          style={{
            left: `${metrics.railX}px`,
            top: `${endTop + 8}px`,
            height: "48px",
          }}
          aria-hidden="true"
        />
      )}

      {items.map((item, index) => {
        const isCurrent = item.status === "current";
        const threshold = metrics.stops[index] ?? 0;
        const isReached = isCurrent
          ? activeProgress >= threshold - 0.04
          : activeProgress >= threshold - 0.025;

        return (
          <motion.article
            key={`${item.date}-${item.title}`}
            className={`jrn-item ${isReached ? "is-reached" : ""} ${
              isCurrent ? "is-current" : ""
            }`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease: "easeOut" }
            }
          >
            <div className="jrn-date">{item.date}</div>

            <div className="jrn-node-cell">
              <span
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                className={`jrn-node ${isCurrent ? "is-current" : ""}`}
                aria-hidden="true"
              />
            </div>

            <div className="jrn-content">
              <div className="jrn-title-row">
                <h3 className="jrn-title">{item.title}</h3>
                {isCurrent && <span className="jrn-badge">Currently here</span>}
              </div>

              <p className="jrn-description">{item.description}</p>

              {item.link?.href && (
                <a
                  href={item.link.href}
                  className="jrn-project-link"
                  target={item.link.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span>{item.link.label || "View project"}</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
