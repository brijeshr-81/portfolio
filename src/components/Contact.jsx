import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, ArrowUpRight, Loader2, Check } from "lucide-react";
import LinkedInIcon from "./icons/LinkedInIcon";
import { contact } from "../data/content";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const IS_CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.subject.trim()) next.subject = "Required";
    if (form.message.trim().length < 10) next.message = "Say a little more (10+ chars)";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!IS_CONFIGURED) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("sent");
      setForm(initialForm);
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
    }
  };

  const fields = [
    { key: "name", label: "NAME", placeholder: "Your name", type: "input" },
    { key: "email", label: "EMAIL", placeholder: "you@company.com", type: "input" },
    { key: "subject", label: "SUBJECT", placeholder: "What's this about?", type: "input" },
    { key: "message", label: "MESSAGE", placeholder: "Tell me about the role or project...", type: "textarea" },
  ];

  return (
    <section id="contact" className="relative px-6 py-28 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-xs tracking-widest text-accent">
            {contact.eyebrow}
          </span>
          <span className="h-px flex-1 bg-panel-border" />
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-5xl font-bold leading-[0.95] text-white sm:text-6xl md:text-7xl">
              {contact.headingSolid}
            </h2>
            <h2 className="text-outline font-display text-5xl font-bold leading-[0.95] sm:text-6xl md:text-7xl">
              {contact.headingOutline}
            </h2>

            <p className="mt-8 max-w-md text-sm leading-relaxed text-gray-400 md:text-base">
              {contact.blurb}
            </p>

            <div className="mt-10 flex flex-col gap-px overflow-hidden rounded-lg border border-panel-border">
              {[
                { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
                { icon: Phone, label: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}` },
                { icon: LinkedInIcon, label: contact.linkedin.label, href: contact.linkedin.href },
                { icon: MapPin, label: contact.place, href: null },
              ].map(({ icon: Icon, label, href }) => {
                const Wrapper = href ? "a" : "div";
                return (
                  <Wrapper
                    key={label}
                    {...(href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {})}
                    className="group flex items-center justify-between bg-panel/40 px-5 py-4 transition-colors hover:bg-panel"
                  >
                    <span className="flex items-center gap-3 text-sm text-gray-300">
                      <Icon size={16} className="text-accent" />
                      {label}
                    </span>
                    {href && (
                      <ArrowUpRight
                        size={16}
                        className="text-gray-600 transition-colors group-hover:text-accent"
                      />
                    )}
                  </Wrapper>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-panel-border bg-panel/40 p-6 sm:p-8"
          >
            {fields.map(({ key, label, placeholder, type }) => (
              <div key={key} className="mb-5">
                <label
                  htmlFor={key}
                  className="mb-2 block font-mono text-[11px] tracking-widest text-gray-500"
                >
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea
                    id={key}
                    rows={4}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={update(key)}
                    className="w-full resize-none rounded-md border border-panel-border bg-ink/60 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-accent"
                  />
                ) : (
                  <input
                    id={key}
                    type={key === "email" ? "email" : "text"}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={update(key)}
                    className="w-full rounded-md border border-panel-border bg-ink/60 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-accent"
                  />
                )}
                {errors[key] && (
                  <p className="mt-1.5 text-xs text-red-400">{errors[key]}</p>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-mono text-[12px] font-medium tracking-widest text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> SENDING...
                </>
              ) : status === "sent" ? (
                <>
                  <Check size={14} /> MESSAGE SENT
                </>
              ) : (
                <>
                  SEND MESSAGE <ArrowUpRight size={14} />
                </>
              )}
            </button>

            {status === "sent" && (
              <p className="mt-3 text-center text-xs text-accent">
                Thanks — I'll get back to you soon.
              </p>
            )}
            {status === "error" && !IS_CONFIGURED && (
              <p className="mt-3 text-center text-xs text-red-400">
                Contact form isn't configured yet — email me directly at{" "}
                <a className="underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>{" "}
                in the meantime.
              </p>
            )}
            {status === "error" && IS_CONFIGURED && (
              <p className="mt-3 text-center text-xs text-red-400">
                Something went wrong sending that — try again, or email{" "}
                <a className="underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>{" "}
                directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
