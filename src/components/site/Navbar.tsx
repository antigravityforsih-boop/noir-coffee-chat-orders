import { useEffect, useState } from "react";

import { site, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-500",
        scrolled && "glass-nav",
      )}
    >
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:h-20 md:grid-cols-[1fr_auto_1fr] md:px-10">
        <a href="#story" className="flex min-w-0 flex-col leading-none">
          <span className="truncate font-display text-lg tracking-[0.18em] text-ivory uppercase md:text-xl">
            {site.brand.name}
          </span>
          <span className="mt-1 truncate text-[0.56rem] font-medium tracking-[0.34em] text-gold uppercase">
            {site.brand.subtitle}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-xs font-medium tracking-[0.2em] text-ivory/80 uppercase transition-colors hover:text-ivory"
            >
              {link.label}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-gradient transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex justify-end">
          <MagneticButton href={whatsappLink()} external size="sm">
            Order Now
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
