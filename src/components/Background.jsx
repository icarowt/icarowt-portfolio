import { motion, useScroll, useTransform } from "framer-motion";

export default function Background() {
  const { scrollY } = useScroll();
  const gridOpacity = useTransform(scrollY, [0, 800], [0.5, 0.15]);
  const glowX = useTransform(scrollY, [0, 2000], ["20%", "70%"]);
  const glowY = useTransform(scrollY, [0, 2000], ["20%", "75%"]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          opacity: gridOpacity,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 0%, transparent 75%)",
          maskImage: "radial-gradient(ellipse at center, black 0%, transparent 75%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) =>
              `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.04), transparent 50%)`
          ),
        }}
      />
    </>
  );
}
