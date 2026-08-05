import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUp, Cloud, Server, Database, Users } from "lucide-react";
import { hero, capabilities } from "../data/content";

const icons = { Cloud, Server, Database, Users };

const lineVariants = {
  hidden: { y: "100%", opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

const nameStyle = { fontSize: "clamp(3.25rem, 11vw, 8.5rem)" };
const roleStyle = { fontSize: "clamp(1.5rem, 4.2vw, 3.25rem)" };

const namePrefix = hero.name.slice(0, -2);
const nameSuffix = hero.name.slice(-2);

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const SECTION_IDS = ["top", "about", "experience", "work", "contact"];
const NAV_OFFSET = 88;

function scrollToNextSection() {
  const next = SECTION_IDS.map((id) => document.getElementById(id))
    .filter(Boolean)
    .find((el) => el.getBoundingClientRect().top > NAV_OFFSET + 10);

  const targetY = next
    ? next.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    : document.body.scrollHeight;

  window.scrollTo({ top: Math.max(targetY, 0), behavior: "smooth" });
}

function ScrollButton() {
  const { scrollYProgress } = useScroll();
  const [atBottom, setAtBottom] = useState(false);
  const dashoffset = useTransform(
    scrollYProgress,
    [0, 1],
    [RING_CIRCUMFERENCE, 0]
  );

  useEffect(() => {
    return scrollYProgress.on("change", (v) => setAtBottom(v > 0.98));
  }, [scrollYProgress]);

  const handleClick = () => {
    if (atBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToNextSection();
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.3, duration: 0.6 }}
      className="fixed right-6 bottom-8 z-40 flex w-fit items-center gap-3 font-mono text-[11px] tracking-widest text-gray-400 hover:text-accent md:right-12"
    >
      <span className="relative flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 44 44"
          className="absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--color-panel-border)"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="22"
            cy="22"
            r={RING_RADIUS}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            style={{ strokeDashoffset: dashoffset }}
          />
        </svg>
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 backdrop-blur-sm">
          <motion.span
            animate={atBottom ? { y: 0 } : { y: [0, 4, 0] }}
            transition={{ repeat: atBottom ? 0 : Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            {atBottom ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          </motion.span>
        </span>
      </span>
      {atBottom ? "TOP" : "SCROLL"}
    </motion.button>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-28 md:px-12"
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

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h1 className="overflow-hidden">
              <span className="block overflow-hidden">
                <motion.span
                  custom={0}
                  variants={lineVariants}
                  initial="hidden"
                  animate="show"
                  className="block leading-[0.92] font-bold tracking-tight text-white"
                  style={nameStyle}
                >
                  {namePrefix}
                  <span className="text-accent">{nameSuffix}</span>
                </motion.span>
              </span>
              <span className="mt-2 block overflow-hidden md:mt-4">
                <motion.span
                  custom={1}
                  variants={lineVariants}
                  initial="hidden"
                  animate="show"
                  className="text-outline block leading-[0.95] font-bold tracking-tight uppercase"
                  style={roleStyle}
                >
                  {hero.role}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-10 max-w-2xl space-y-3 border-t border-panel-border pt-8"
            >
              {hero.paragraphs.map((p, i) => (
                <p
                  key={p}
                  className={
                    i === 0
                      ? "text-base text-gray-200 md:text-lg"
                      : "text-sm leading-relaxed text-gray-500 md:text-base"
                  }
                >
                  {p}
                </p>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid h-full grid-cols-2 gap-5"
          >
            {capabilities.groups.map((group, i) => {
              const Icon = icons[group.icon];
              return (
                <div
                  key={group.num}
                  className="rounded-lg border border-panel-border bg-panel/40 p-6 transition-colors hover:border-accent/50"
                >
                  <span className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-widest text-accent">
                    <Icon size={18} />
                    {group.title}
                  </span>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-gray-300"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gray-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <ScrollButton />
    </section>
  );
}
