import { animate, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { site, type CraftStat } from "@/config/site";

export function CraftStats() {
  const [paused, setPaused] = useState(false);
  const ribbon = [...site.craft.marquee, ...site.craft.marquee];

  return (
    <section id="craft" className="relative bg-void">
      <div className="relative border-y border-gold/20 py-5">
        <div className="overflow-hidden">
          <div
            className="animate-marquee flex w-max"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {ribbon.map((phrase, index) => (
                  <li
                    key={`${copy}-${index}`}
                    className="eyebrow flex items-center text-ivory/80 whitespace-nowrap"
                  >
                    <span className="px-6 md:px-10">{phrase}</span>
                    <span aria-hidden className="text-gold">
                      •
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play moving text" : "Pause moving text"}
          className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-void/80 text-gold backdrop-blur-md transition-colors hover:border-gold motion-reduce:hidden"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      </div>

      <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-gold/15 px-6 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-20">
        {site.craft.stats.map((stat) => (
          <StatCounter key={stat.label} stat={stat} />
        ))}
      </dl>
    </section>
  );
}

function StatCounter({ stat }: { stat: CraftStat }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = numberRef.current;
    if (!inView || !node) return;
    if (reduceMotion) {
      node.textContent = String(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, stat.value]);

  return (
    <div ref={containerRef} className="flex flex-col items-center px-6 py-8 text-center sm:py-2">
      <dd className="text-gold-gradient font-display text-6xl leading-none font-medium md:text-7xl">
        <span ref={numberRef}>0</span>
        <span className="text-4xl md:text-5xl">{stat.suffix}</span>
      </dd>
      <dt className="eyebrow mt-5 text-taupe">{stat.label}</dt>
    </div>
  );
}
