import LinkedInIcon from "./icons/LinkedInIcon";
import { contact } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-panel-border px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="font-display text-sm font-bold text-white">
          Brijesh<span className="text-accent">.R</span>
        </span>
        <span className="font-mono text-[11px] tracking-widest text-gray-600">
          © {new Date().getFullYear()} — BENGALURU, IN · DESIGNED & BUILT WITH INTENT
        </span>
        <a
          href={contact.linkedin.href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-gray-400 hover:text-accent"
        >
          <LinkedInIcon size={13} /> LINKEDIN
        </a>
      </div>
    </footer>
  );
}
