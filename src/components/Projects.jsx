import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

const PROJECTS = [
  {
    num: "01",
    name: "GuarAssist",
    tagline: "Plataforma web com visão computacional para detecção de pragas em lavouras de guaraná.",
    description:
      "Aplicação web responsiva que integra visão computacional para identificar pragas em plantações de guaraná através da câmera do dispositivo. Frontend construído em React com interface otimizada para uso em campo, backend em Python servindo o modelo via API. Permite que produtores ajam preventivamente, reduzindo perdas na colheita.",
    sector: "Agritech",
    role: "Full Stack Web",
    year: "2026",
    tags: ["React", "Python", "Computer Vision", "REST API"],
  },
  {
    num: "02",
    name: "Keryos ERP",
    tagline: "Sistema web completo de gestão para o setor alimentício.",
    description:
      "ERP web desenvolvido sob medida para empresas do ramo alimentício. Plataforma full stack com React no frontend e Node.js no backend, contemplando módulos de controle de estoque, gestão financeira e otimização de rotas de entrega. Orquestra a operação de ponta a ponta, do recebimento de pedidos até a logística de distribuição.",
    sector: "Food Tech",
    role: "Full Stack Web",
    year: "2026",
    tags: ["React", "Node.js", "Tailwind", "SaaS"],
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const x = ((e.clientX - rect.left - cx) / cx) * 6;
    const y = ((e.clientY - rect.top - cy) / cy) * -5;
    setTilt({ x: y, y: x });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setHover(false);
  }

  return (
    <motion.article
      ref={ref}
      style={{ rotateX, y, opacity, transformPerspective: 1400 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: hover ? tilt.x : 0,
          rotateY: hover ? tilt.y : 0,
          y: hover ? -14 : 0,
          scale: hover ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="relative rounded-3xl border bg-[#141414] p-10 overflow-hidden cursor-default"
        style={{
          borderColor: hover ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)",
          boxShadow: hover
            ? "0 40px 80px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)"
            : "0 12px 32px rgba(0,0,0,0.4)",
          transformStyle: "preserve-3d",
          transition: "border-color 0.3s, box-shadow 0.5s",
        }}
      >
        {/* Inner glow on hover */}
        <motion.div
          animate={{ opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.04), transparent 60%)",
          }}
        />

        {/* Card number */}
        <span className="absolute top-8 right-8 font-mono text-xs text-white/20">
          {project.num} / {String(PROJECTS.length).padStart(2, "0")}
        </span>

        {/* Meta */}
        <div className="flex flex-wrap gap-6 font-mono text-[11px] text-white/30 uppercase tracking-widest mb-8 pb-6 border-b border-white/[0.06]">
          <span>
            <span className="text-white/15">Setor / </span>
            {project.sector}
          </span>
          <span>
            <span className="text-white/15">Função / </span>
            {project.role}
          </span>
          <span>
            <span className="text-white/15">Ano / </span>
            {project.year}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-[clamp(1.8rem,4vw,3rem)] font-medium tracking-tight leading-none mb-3">
          {project.name}
        </h3>

        {/* Tagline */}
        <p className="text-white/50 text-[1.05rem] leading-snug mb-6 max-w-xl">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="text-white/35 text-sm leading-relaxed mb-8 max-w-xl">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] text-white/60 border border-white/[0.08] bg-white/[0.02] rounded-full px-3 py-1.5 tracking-wide"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Shadow under floating card */}
      <motion.div
        animate={{ scale: hover ? 0.88 : 1, opacity: hover ? 0.35 : 0.55 }}
        transition={{ duration: 0.4 }}
        className="mx-[8%] h-6 -mt-2 rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-40">
      <SectionLabel number="03" label="Projetos selecionados" />

      <Reveal delay={0.1}>
        <h2 className="text-[clamp(1.75rem,3.5vw,2.8rem)] font-medium leading-tight tracking-tight mb-20 max-w-xl">
          Trabalho recente.
        </h2>
      </Reveal>

      <div
        className="grid gap-8"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
          perspective: "1800px",
        }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
