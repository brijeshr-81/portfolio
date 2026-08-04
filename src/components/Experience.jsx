import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 pt-28 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading eyebrow={experience.eyebrow} heading={experience.heading} />

        <div className="relative">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-panel-border md:block" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-0 top-0 hidden h-full w-px bg-accent md:block"
          />

          <div className="flex flex-col gap-px">
            {experience.roles.map((role, i) => (
              <motion.div
                key={role.title + role.period}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative grid grid-cols-1 gap-4 border-b border-panel-border py-8 last:border-b-0 md:grid-cols-[220px_1fr] md:gap-8 md:pl-8"
              >
                <span
                  className={`absolute left-[-4.5px] top-10 hidden h-2.5 w-2.5 rounded-full md:block ${
                    role.current ? "bg-accent" : "bg-gray-600"
                  }`}
                />
                <div>
                  <div className="font-mono text-xs tracking-widest text-accent">
                    {role.period}
                  </div>
                  <div className="mt-1 font-mono text-xs tracking-widest text-gray-500">
                    {role.place}
                  </div>
                </div>

                <div>
                  <h3
                    className={`text-xl font-bold sm:text-2xl ${
                      role.current ? "text-accent" : "text-white"
                    }`}
                  >
                    {role.title}
                  </h3>
                  <div className="mt-1 mb-4 text-sm text-gray-500">{role.org}</div>
                  <ul className="mb-5 space-y-2">
                    {role.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-2 text-sm leading-relaxed text-gray-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-600" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-panel-border px-3 py-1 font-mono text-[10px] tracking-widest text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
