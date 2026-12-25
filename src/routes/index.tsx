import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { CraftStats } from "@/components/site/CraftStats";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { Preloader } from "@/components/site/Preloader";
import { ScrollPourHero } from "@/components/site/ScrollPourHero";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { SignatureMenu } from "@/components/site/SignatureMenu";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { site, type MenuFilter } from "@/config/site";

const TITLE = `${site.brand.name} — ${site.brand.subtitle} | Specialty Coffee`;
const DESCRIPTION =
  "Single-origin Arabica, small-batch roasted and poured to order. Explore the signature menu and order on WhatsApp.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  validateSearch: (search): { filter?: string } => {
    const filter = search["filter"];
    return typeof filter === "string" ? { filter } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MIN_PRELOAD_MS = 1200;
const MAX_PRELOAD_MS = 5000;

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: MenuFilter = site.menu.filters.find((option) => option === search.filter) ?? "All";

  const [videoReady, setVideoReady] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const handleReady = useCallback(() => setVideoReady(true), []);

  useEffect(() => {
    const min = window.setTimeout(() => setMinElapsed(true), MIN_PRELOAD_MS);
    // Never trap a visitor behind the curtain if the video is slow.
    const max = window.setTimeout(() => setVideoReady(true), MAX_PRELOAD_MS);
    return () => {
      window.clearTimeout(min);
      window.clearTimeout(max);
    };
  }, []);

  const handleFilterChange = (next: MenuFilter) => {
    void navigate({
      to: ".",
      search: next === "All" ? {} : { filter: next },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <SmoothScroll>
      <Preloader visible={!(videoReady && minElapsed)} />
      <ScrollProgress />
      <div aria-hidden className="film-grain" />
      <Navbar />
      <main>
        <ScrollPourHero onReady={handleReady} />
        <CraftStats />
        <SignatureMenu filter={filter} onFilterChange={handleFilterChange} />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
