import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";
import Marquee from "./Marquee";
import { approach } from "../data/content";

export default function Approach() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading eyebrow={approach.eyebrow} heading={approach.heading} />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl text-sm leading-relaxed text-gray-400 md:text-base"
        >
          {approach.intro}
        </motion.p>

        <div className="grid grid-cols-1 divide-y divide-panel-border rounded-lg border border-panel-border bg-panel/40 md:grid-cols-3 md:divide-x md:divide-y-0">
          {approach.cards.map((card, i) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-8"
            >
              <div
                className={`mb-4 font-display text-3xl font-bold ${
                  card.num === "03" ? "text-accent" : "text-gray-700"
                }`}
              >
                {card.num}
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">{card.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{card.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-px grid grid-cols-2 border border-t-0 border-panel-border bg-panel/70 md:grid-cols-4">
          {approach.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border-b border-panel-border p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="font-display text-3xl font-bold text-accent sm:text-4xl">
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix ?? ""}
                  suffix={stat.suffix ?? ""}
                />
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-widest text-gray-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <Marquee items={approach.marquee} />
        </div>
      </div>
    </section>
  );
}
