import { motion } from "framer-motion";
import { Cloud, Server, Database, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { capabilities } from "../data/content";

const icons = { Cloud, Server, Database, Users };

export default function Capabilities() {
  return (
    <section id="stack" className="relative px-6 py-28 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow={capabilities.eyebrow}
              heading={capabilities.heading}
              className="mb-8"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-md text-sm leading-relaxed text-gray-400 md:text-base"
            >
              {capabilities.intro}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {capabilities.groups.map((group, i) => {
              const Icon = icons[group.icon];
              return (
                <motion.div
                  key={group.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-lg border border-panel-border bg-panel/40 p-6 transition-colors hover:border-accent/50"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-accent">
                      <Icon size={14} />
                      {group.title}
                    </span>
                    <span className="font-mono text-xs text-gray-600">
                      {group.num}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-gray-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-gray-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
