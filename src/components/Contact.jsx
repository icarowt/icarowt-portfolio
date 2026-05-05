import { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="M22 7L12 13 2 7"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
  </svg>
);

const LINKS = [
  {
    icon: MailIcon,
    label: "wticaro@gmail.com",
    tooltip: "wticaro@gmail.com",
    href: "mailto:wticaro@gmail.com",
    delay: 0,
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    tooltip: "github.com/icarowt",
    href: "https://github.com/icarowt",
    delay: 0.12,
  },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    tooltip: "linkedin.com/in/icarowt",
    href: "https://linkedin.com/in/icarowt",
    delay: 0.24,
  },
];

function Orb({ link }) {
  const [hover, setHover] = useState(false);
  const Icon = link.icon;

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 30, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: link.delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.a
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={link.label}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        animate={{ y: hover ? -12 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: 88,
          height: 88,
          background: hover
            ? "radial-gradient(circle at 30% 30%, #222, #0f0f0f 70%)"
            : "radial-gradient(circle at 30% 30%, #1c1c1c, #0a0a0a 70%)",
          border: hover
            ? "1px solid rgba(255,255,255,0.2)"
            : "1px solid rgba(255,255,255,0.08)",
          boxShadow: hover
            ? "0 24px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.08)"
            : "0 10px 28px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
          transition: "background 0.3s, border-color 0.3s, box-shadow 0.4s",
          cursor: "pointer",
          color: hover ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.45)",
        }}
      >
        <motion.span
          animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.85 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 65%)",
          }}
        />
        <motion.div
          animate={{ scale: hover ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Icon />
        </motion.div>
      </motion.a>

      <motion.div
        animate={{ scaleX: hover ? 0.7 : 1, opacity: hover ? 0.3 : 0.5 }}
        transition={{ duration: 0.4 }}
        className="mt-1 w-10 h-3 rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(0,0,0,0.6), transparent 70%)",
          filter: "blur(5px)",
        }}
      />

      <motion.span
        animate={{ opacity: hover ? 1 : 0, y: hover ? 0 : -4 }}
        transition={{ duration: 0.25 }}
        className="mt-3 font-mono text-[11px] text-white/40 whitespace-nowrap pointer-events-none"
      >
        {link.tooltip}
      </motion.span>
    </motion.div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-40">
      <div className="text-center">
        <SectionLabel number="04" label="Contato" />

        <Reveal delay={0.1}>
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-none tracking-tight mb-6 mx-auto">
            Vamos conversar?
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-white/40 text-lg leading-relaxed mx-auto max-w-md mb-20">
            Aberto a oportunidades de trabalho, freelas ou conversas sobre
            projetos. Responderei o mais breve possível.
          </p>
        </Reveal>

        <div className="flex justify-center items-end gap-12 flex-wrap">
          {LINKS.map((l) => (
            <Orb key={l.label} link={l} />
          ))}
        </div>
      </div>

      <Reveal delay={0.3}>
        <div className="mt-24 pt-8 border-t border-white/[0.06] flex justify-between items-center flex-wrap gap-4">
          <span className="font-mono text-xs text-white/20">
            © 2026 Icaro Costa, Manaus, AM
          </span>
          <span className="font-mono text-xs text-white/20">
            React, Vite, Framer Motion, Tailwind
          </span>
        </div>
      </Reveal>
    </section>
  );
}
