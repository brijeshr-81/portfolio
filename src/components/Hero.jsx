import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hero } from "../data/content";

const lineVariants = {
  hidden: { y: "100%", opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

const bigLine = "leading-[0.92] font-bold uppercase tracking-tight";
const bigLineStyle = { fontSize: "clamp(2.75rem, 10vw, 8.5rem)" };

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-28 pb-16 md:px-12"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center">
        <div className="mb-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-gray-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            AVAILABLE FOR WORK
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-right font-mono text-[11px] tracking-widest text-gray-400"
          >
            <div>{hero.location}</div>
            <div className="text-accent">{hero.stackTag}</div>
          </motion.div>
        </div>

        <h1 className="overflow-hidden">
          <span className="block overflow-hidden">
            <motion.span
              custom={0}
              variants={lineVariants}
              initial="hidden"
              animate="show"
              className={`block text-white ${bigLine}`}
              style={bigLineStyle}
            >
              {hero.name}
            </motion.span>
          </span>
          {hero.titleSolid.map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                custom={i + 1}
                variants={lineVariants}
                initial="hidden"
                animate="show"
                className={`block text-white ${bigLine}`}
                style={bigLineStyle}
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden">
            <motion.span
              custom={hero.titleSolid.length + 1}
              variants={lineVariants}
              initial="hidden"
              animate="show"
              className={`text-outline block ${bigLine}`}
              style={bigLineStyle}
            >
              {hero.titleOutline}
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-10 max-w-2xl border-t border-panel-border pt-8"
        >
          <p className="text-base text-gray-200 md:text-lg">{hero.lead}</p>
          <p className="mt-2 text-sm text-gray-500 md:text-base">{hero.sub}</p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="mt-10 ml-auto flex w-fit items-center gap-3 font-mono text-[11px] tracking-widest text-gray-400 hover:text-accent"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-panel-border">
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </span>
        SCROLL
      </motion.a>
    </section>
  );
}
