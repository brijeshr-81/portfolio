import { motion } from "framer-motion";

function renderHeading(parts) {
  if (typeof parts === "string") return parts;
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <span key={i}>{part}</span>
    ) : (
      <span
        key={i}
        className={part.accent ? "text-accent" : part.muted ? "text-gray-500" : ""}
      >
        {part.text}
      </span>
    )
  );
}

export default function SectionHeading({ eyebrow, heading, className = "" }) {
  return (
    <div className={`mb-12 ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-5 flex items-center gap-4"
      >
        <span className="font-mono text-xs tracking-widest text-accent">
          {eyebrow}
        </span>
        <span className="h-px flex-1 bg-panel-border" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
      >
        {renderHeading(heading)}
      </motion.h2>
    </div>
  );
}
