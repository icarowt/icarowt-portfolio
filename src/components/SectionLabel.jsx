import Reveal from "./Reveal";

export default function SectionLabel({ number, label }) {
  return (
    <Reveal>
      <div className="flex items-center gap-4 mb-8">
        <span className="font-mono text-xs text-white/30">{number}</span>
        <div className="h-px w-8 bg-white/15" />
        <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
          {label}
        </span>
      </div>
    </Reveal>
  );
}
