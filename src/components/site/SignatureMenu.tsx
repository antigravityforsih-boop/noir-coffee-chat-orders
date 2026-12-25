import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";

import { site, type MenuFilter, type MenuItem } from "@/config/site";
import { cn } from "@/lib/utils";

import { OrderDrawer } from "./OrderDrawer";
import { TiltMenuCard } from "./TiltMenuCard";

interface SignatureMenuProps {
  filter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

export function SignatureMenu({ filter, onFilterChange }: SignatureMenuProps) {
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const items =
    filter === "All"
      ? site.menu.items
      : site.menu.items.filter((item) => item.categories.includes(filter));

  const handleSelect = (item: MenuItem) => {
    setSelected(item);
    setDrawerOpen(true);
  };

  return (
    <section id="menu" className="relative scroll-mt-20 bg-void px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col items-center text-center">
          <p className="eyebrow text-gold">{site.menu.eyebrow}</p>
          <h2 className="mt-5 font-display text-4xl font-medium text-ivory md:text-6xl">
            {site.menu.headline}
          </h2>
          <span aria-hidden className="mt-8 block h-px w-24 bg-gold-gradient" />
        </header>

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filter drinks"
            className="mx-auto mt-12 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-glass bg-surface p-1.5"
          >
            {site.menu.filters.map((option) => {
              const active = option === filter;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilterChange(option)}
                  className={cn(
                    "relative rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                    active ? "text-primary-foreground" : "text-taupe hover:text-ivory",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="menu-filter-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-gold-gradient"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <TiltMenuCard key={item.id} item={item} onSelect={handleSelect} />
              ))}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>

      <OrderDrawer item={selected} open={drawerOpen} onOpenChange={setDrawerOpen} />
    </section>
  );
}
