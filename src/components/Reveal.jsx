import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 28, className = "" }) {
  const ref = useRef(null);
  // once: false — reativa quando sai e volta
  const inView = useInView(ref, { once: false, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay: inView ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
