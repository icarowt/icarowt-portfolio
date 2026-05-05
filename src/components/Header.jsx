import { motion } from "framer-motion";

const NAV = [
  { href: "#about", label: "Sobre", num: "01" },
  { href: "#skills", label: "Stack", num: "02" },
  { href: "#projects", label: "Projetos", num: "03" },
  { href: "#contact", label: "Contato", num: "04" },
];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: "rgba(10,10,10,0.75)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#top" className="text-sm font-semibold tracking-tight">
          Icaro Costa
          <span className="text-white/30 font-normal ml-2">/ Full Stack</span>
        </a>
        <nav className="hidden md:flex gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs text-white/50 hover:text-white transition-colors duration-200 flex items-center gap-1.5"
            >
              <span className="text-white/20">{item.num}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
