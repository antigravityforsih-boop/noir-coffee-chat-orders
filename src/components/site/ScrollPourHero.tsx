import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef } from "react";

import { site, type StoryMilestone } from "@/config/site";
import { cn } from "@/lib/utils";

interface ScrollPourHeroProps {
  /** Called once the video knows its length and can be scrubbed. */
  onReady: () => void;
}

export function ScrollPourHero({ onReady }: ScrollPourHeroProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // The video may have loaded before the page became interactive.
  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 1) onReady();
  }, [onReady]);

  // Scroll position drives the video's playhead, eased so it glides in both directions.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const ease = reduceMotion ? 1 : 0.12;
    let current = 0;
    let frame = 0;

    const tick = () => {
      const duration = video.duration;
      if (Number.isFinite(duration) && duration > 0) {
        const target = scrollYProgress.get() * (duration - 0.05);
        current += (target - current) * ease;
        if (!video.seeking && Math.abs(video.currentTime - current) > 0.008) {
          video.currentTime = current;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Phones only decode frames for scrubbing after a first play from a touch.
    const prime = () => {
      void video
        .play()
        .then(() => video.pause())
        .catch(() => undefined);
    };
    window.addEventListener("touchstart", prime, { once: true, passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("touchstart", prime);
    };
  }, [scrollYProgress, reduceMotion]);

  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.18], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.18], [0, -80]);
  const introScale = useTransform(scrollYProgress, [0, 0.18], [1, 1.06]);
  const introBlur = useTransform(scrollYProgress, [0.08, 0.18], [0, 14]);
  const introFilter = useTransform(introBlur, (v) => `blur(${v}px)`);
  const introEvents = useTransform(scrollYProgress, (v) => (v < 0.16 ? "auto" : "none"));

  const closingOpacity = useTransform(scrollYProgress, [0.82, 0.9, 1], [0, 1, 1]);
  const closingY = useTransform(scrollYProgress, [0.82, 0.9], [40, 0]);
  const closingBlur = useTransform(scrollYProgress, [0.82, 0.9], [12, 0]);
  const closingFilter = useTransform(closingBlur, (v) => `blur(${v}px)`);
  const closingEvents = useTransform(scrollYProgress, (v) => (v > 0.86 ? "auto" : "none"));

  return (
    <section id="story" ref={wrapperRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-void">
        <video
          ref={videoRef}
          src={site.hero.video}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedMetadata={onReady}
          aria-hidden
          className="h-full w-full scale-[1.12] object-cover"
        />
        <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
        <div aria-hidden className="hero-vignette pointer-events-none absolute inset-0" />

        {/* 0–18%: headline */}
        <motion.div
          style={{
            opacity: introOpacity,
            y: introY,
            scale: introScale,
            filter: introFilter,
            pointerEvents: introEvents,
          }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div aria-hidden className="hero-scrim pointer-events-none absolute inset-0" />
          <p className="eyebrow relative mb-6 text-gold">{site.brand.name}</p>
          <h1 className="relative font-display text-5xl leading-[1.02] font-medium text-ivory sm:text-6xl md:text-8xl">
            {site.hero.headlineLead}{" "}
            <em className="text-gold-gradient pr-2 font-normal italic">
              {site.hero.headlineAccent}
            </em>
          </h1>
          <p className="relative mt-6 max-w-md text-base text-ivory/90 md:text-lg">{site.hero.subtext}</p>
          <div className="absolute inset-x-0 bottom-10 flex justify-center">
            <span className="eyebrow animate-scroll-hint text-gold">
              {site.hero.scrollHint} ↓
            </span>
          </div>
        </motion.div>

        {site.hero.milestones.map((milestone) => (
          <StoryCard key={milestone.eyebrow} milestone={milestone} progress={scrollYProgress} />
        ))}

        {/* 82–100%: hand-off to the menu */}
        <motion.div
          style={{
            opacity: closingOpacity,
            y: closingY,
            filter: closingFilter,
            pointerEvents: closingEvents,
          }}
          className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-[14vh] text-center"
        >
          <h2 className="font-display text-3xl text-ivory italic md:text-5xl">
            {site.hero.closingTitle}
          </h2>
          <a
            href="#menu"
            className="eyebrow mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-void/40 px-7 py-4 text-gold-light backdrop-blur-md transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {site.hero.closingCta} ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function StoryCard({
  milestone,
  progress,
}: {
  milestone: StoryMilestone;
  progress: MotionValue<number>;
}) {
  const [start, end] = milestone.range;
  const stops = [start, start + 0.05, end - 0.05, end];
  const opacity = useTransform(progress, stops, [0, 1, 1, 0]);
  const y = useTransform(progress, stops, [48, 0, 0, -48]);
  const scale = useTransform(progress, stops, [0.95, 1, 1, 0.97]);
  const blur = useTransform(progress, stops, [12, 0, 0, 12]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-end px-5 pb-[12vh] md:items-center md:px-16 md:pb-0 lg:px-24",
        milestone.align === "left" ? "justify-start" : "justify-end",
      )}
    >
      <motion.article
        style={{ opacity, y, scale, filter }}
        className="glass-card w-full max-w-sm rounded-2xl p-7 md:p-9"
      >
        <p className="eyebrow text-gold">{milestone.eyebrow} /</p>
        <h2 className="mt-4 font-display text-2xl text-ivory md:text-3xl">{milestone.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75 md:text-base">
          {milestone.description}
        </p>
      </motion.article>
    </div>
  );
}
