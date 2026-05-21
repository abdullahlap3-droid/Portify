"use client";

import { motion } from "framer-motion";

export function AuthMotion({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay, duration: 0.35, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
