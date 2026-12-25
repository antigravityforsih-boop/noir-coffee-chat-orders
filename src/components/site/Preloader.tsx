import { AnimatePresence, motion } from "framer-motion";

import { site } from "@/config/site";

export function Preloader({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0, y: "-12%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="font-display text-2xl tracking-[0.3em] text-ivory uppercase md:text-3xl">
            {site.brand.name}
          </span>
          <motion.span
            aria-hidden
            className="mt-6 block h-px w-48 origin-center bg-gold-gradient md:w-64"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
