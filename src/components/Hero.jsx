import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, GraduationCap } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.95]);

  return (
    <section
      id="top"
      className="min-h-screen flex items-center relative pt-24 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div style={{ y, opacity, scale }}>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] mb-10"
          >
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            />
            <span className="font-mono text-xs text-white/50">
              Disponível para novos projetos
            </span>
          </motion.div>

          {/* Nome — destaque principal */}
          <div className="mb-6">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-semibold leading-none tracking-tight text-[clamp(4rem,13vw,12rem)]"
              style={{ letterSpacing: "-0.04em" }}
            >
              Icaro
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="font-semibold leading-none tracking-tight text-[clamp(4rem,13vw,12rem)] text-white/30"
              style={{ letterSpacing: "-0.04em" }}
            >
              Costa.
            </motion.h1>
          </div>

          {/* Eyebrow abaixo do nome */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-mono text-xs text-white/30 tracking-widest mb-10"
          >
            FULL STACK DEVELOPER
          </motion.p>

          {/* Sub + meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="grid md:grid-cols-[1fr_auto] gap-8 items-end max-w-5xl"
          >
            <p className="text-white/40 text-lg leading-relaxed max-w-lg">
              Desenvolvo aplicações web modernas, interfaces fluidas, APIs
              robustas e sistemas completos do ERP corporativo a soluções com
              visão computacional aplicada.
            </p>
            <div className="font-mono text-xs text-white/30 flex flex-col gap-2.5 min-w-[180px]">
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-white/20 shrink-0" />
                Manaus, Amazonas, BR
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap size={12} className="text-white/20 shrink-0" />
                Eng. de Software, 21 anos
              </div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-12 flex gap-3 flex-wrap"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-black text-sm font-medium rounded-full hover:-translate-y-0.5 transition-transform duration-200"
            >
              Ver projetos
              <ArrowRight size={15} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/15 text-sm font-medium rounded-full hover:border-white/40 hover:-translate-y-0.5 transition-all duration-200"
            >
              Entrar em contato
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-10 left-6 font-mono text-[11px] text-white/20 tracking-widest flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8"
            style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.25), transparent)" }}
          />
          SCROLL
        </motion.div>
      </div>
    </section>
  );
}
