import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";

const STATS = [
  { value: "21", label: "Anos" },
  { value: "2+", label: "Em produção" },
  { value: "8", label: "Tecnologias" },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-40">
      <SectionLabel number="01" label="Sobre" />

      <div className="grid md:grid-cols-2 gap-20 items-start">
        <Reveal delay={0.1}>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.8rem)] font-medium leading-tight tracking-tight">
            Foco em web, produto e código de qualidade.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="space-y-5 text-white/50 leading-relaxed text-[1.05rem]">
            <p>
              Atualmente curso Engenharia de Software e desenvolvo aplicações
              web full stack do conceito ao deploy. Trabalho diariamente com
              React, Node.js e ecossistema JavaScript moderno para entregar
              interfaces fluidas e APIs escaláveis.
            </p>
            <p>
              Meu trabalho mais recente envolve resolver problemas reais através
              da web, desde plataformas com visão computacional integrada até
              ERPs completos que orquestram operações inteiras de empresas no
              setor alimentício.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-white/[0.06]">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="text-[2rem] font-medium tracking-tight text-white leading-none mb-1.5">
                    {s.value}
                  </div>
                  <div className="font-mono text-[11px] text-white/25 uppercase tracking-widest">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
