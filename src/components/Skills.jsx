import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

const SKILLS = [
  { name: "JavaScript", category: "Linguagem" },
  { name: "TypeScript", category: "Linguagem" },
  { name: "Java", category: "Linguagem" },
  { name: "Python", category: "Linguagem" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Vite", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
];

// duplicado pra loop contínuo sem corte
const MARQUEE = [...SKILLS, ...SKILLS];

export default function Skills() {
  return (
    <section id="skills" className="py-40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel number="02" label="Stack" />
        <Reveal delay={0.1}>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.8rem)] font-medium leading-tight tracking-tight mb-20 max-w-xl">
            Ferramentas que uso no dia a dia.
          </h2>
        </Reveal>
      </div>

      {/* Marquee — CSS animation pura, não depende de scroll */}
      <div className="relative mb-20 flex overflow-hidden">
        {/* camada de fade nas bordas */}
        <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #0a0a0a, transparent)" }} />
        <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, #0a0a0a, transparent)" }} />

        <motion.div
          className="flex gap-0 shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {MARQUEE.map((s, i) => (
            <span
              key={i}
              className="whitespace-nowrap px-6 text-[clamp(2rem,5vw,4rem)] font-medium tracking-tight"
              style={{ color: i % 2 === 0 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.15)" }}
            >
              {s.name}
              <span style={{ color: "rgba(255,255,255,0.1)", margin: "0 12px" }}>·</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Lista minimalista */}
      <div className="max-w-6xl mx-auto px-6">
        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-0">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center justify-between py-4 border-b border-white/[0.06]"
              >
                <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors duration-200">
                  {skill.name}
                </span>
                <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest">
                  {skill.category.slice(0, 3)}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
