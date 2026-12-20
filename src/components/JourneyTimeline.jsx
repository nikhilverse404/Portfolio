import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Scroll-driven vertical timeline where the progress line and glowing indicator
 * move smoothly from milestone to milestone as the user scrolls through the section.
 */
export default function JourneyTimeline({ items }) {
  const containerRef = useRef(null);
  const markerRefs = useRef([]);
  const [metrics, setMetrics] = useState({ start: 8, span: 0, stops: [] });
  const [activeProgress, setActiveProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 68%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setActiveProgress(latest);
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const measure = () => {
      const markers = markerRefs.current.filter(Boolean);
      if (markers.length < 2) return;

      const containerRect = container.getBoundingClientRect();
      const centers = markers.map((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top - containerRect.top + rect.height / 2;
      });

      const start = centers[0];
      const end = centers[centers.length - 1];
      const span = Math.max(0, end - start);
      const stops = centers.map((c) => (span > 0 ? (c - start) / span : 0));

      setMetrics({ start, span, stops });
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

  const tracerTop = useTransform(
    smoothProgress,
    [0, 1],
    [metrics.start, metrics.start + metrics.span]
  );

  return (
    <div className="timeline" ref={containerRef}>
      {metrics.span > 0 && (
        <>
          <div
            className="timeline-track-rail"
            style={{ top: `${metrics.start}px`, height: `${metrics.span}px` }}
            aria-hidden="true"
          />
          <motion.div
            className="timeline-track-fill"
            style={{
              top: `${metrics.start}px`,
              height: `${metrics.span}px`,
              scaleY: smoothProgress,
            }}
            aria-hidden="true"
          />
          <motion.div
            className="timeline-tracer"
            style={{ top: tracerTop }}
            aria-hidden="true"
          />
        </>
      )}

      {items.map((item, index) => {
        const threshold = metrics.stops[index] ?? 0;
        const isReached = activeProgress >= threshold - 0.02;

        return (
          <motion.div
            className={`timeline-item ${isReached ? "is-reached" : ""}`}
            key={item.title}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <div
              ref={(el) => { markerRefs.current[index] = el; }}
              className={`timeline-marker ${isReached ? "current" : ""}`}
            />
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

