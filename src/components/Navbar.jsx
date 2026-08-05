import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "../data/content";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleClick = (href) => (e) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/80 backdrop-blur-md border-b border-panel-border" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between py-5 pr-6 pl-4 md:pr-12 md:pl-6">
        <a
          href="#top"
          onClick={handleClick("#top")}
          className="font-display text-sm font-bold tracking-wide text-white"
        >
          Brijesh<span className="text-accent">.R</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleClick(item.href)}
              className={`font-mono text-[11px] tracking-widest transition-colors ${
                active === item.href
                  ? "text-accent"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleClick("#contact")}
            className="rounded-full border border-accent/60 px-4 py-1.5 font-mono text-[11px] tracking-widest text-accent transition-colors hover:bg-accent hover:text-ink"
          >
            LET'S TALK
          </a>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-col gap-1 border-t border-panel-border bg-ink/95 px-6 pb-6 pt-2 md:hidden"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleClick(item.href)}
              className="py-3 font-mono text-xs tracking-widest text-gray-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleClick("#contact")}
            className="mt-2 rounded-full border border-accent/60 px-4 py-2 text-center font-mono text-xs tracking-widest text-accent"
          >
            LET'S TALK
          </a>
        </motion.div>
      )}
    </header>
  );
}
