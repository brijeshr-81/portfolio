import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { work } from "../data/content";

export default function Work() {
  return (
    <section id="work" className="relative px-6 pt-28 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading eyebrow={work.eyebrow} heading={work.heading} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {work.projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-lg border border-panel-border bg-panel/40 p-8 transition-colors hover:border-accent/50"
            >
              <div className="mb-6 flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-widest text-accent">
                  {project.tag}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-gray-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mb-6 max-w-lg text-sm leading-relaxed text-gray-400">
                {project.body}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-panel-border px-3 py-1 font-mono text-[10px] tracking-widest text-gray-400"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
