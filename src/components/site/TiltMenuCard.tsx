import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type PointerEvent } from "react";

import { site, type MenuItem } from "@/config/site";

interface TiltMenuCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}

const MAX_TILT = 9;

export function TiltMenuCard({ item, onSelect }: TiltMenuCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });

  const handleMove = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    if (event.pointerType !== "mouse") return;
    rotateY.set((px - 0.5) * 2 * MAX_TILT);
    rotateX.set((0.5 - py) * 2 * MAX_TILT);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={() => onSelect(item)}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      className="group relative flex min-h-[21rem] w-full flex-col overflow-hidden rounded-2xl border border-glass bg-surface/70 p-7 text-left backdrop-blur-xl transition-shadow duration-500 will-change-transform hover:shadow-gold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden motion-reduce:transform-none md:p-8"
    >
      <span
        aria-hidden
        className="card-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="card-border-glow pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <span className="relative flex items-start justify-between gap-4">
        {item.badge ? (
          <span className="eyebrow rounded-full border border-gold/35 px-3 py-1.5 text-gold">
            {item.badge}
          </span>
        ) : (
          <span />
        )}
        <span className="text-gold-gradient shrink-0 font-display text-3xl leading-none">
          {site.brand.currency}
          {item.price}
        </span>
      </span>

      <span className="relative mt-auto block pt-12">
        <span className="block font-display text-2xl leading-tight text-ivory md:text-[1.75rem]">
          {item.name}
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-taupe">{item.description}</span>
        <span className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-t border-gold/15 pt-5">
          {item.notes.map((note, index) => (
            <span key={note} className="text-xs tracking-wide text-ivory/75">
              {index > 0 ? <span className="mr-3 text-gold">·</span> : null}
              {note}
            </span>
          ))}
        </span>
        <span className="eyebrow mt-6 block text-gold opacity-70 transition-opacity group-hover:opacity-100">
          Order this pour →
        </span>
      </span>
    </motion.button>
  );
}
