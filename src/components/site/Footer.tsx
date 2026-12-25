import { site, whatsappLink } from "@/config/site";

import { MagneticButton } from "./MagneticButton";
import { useLenis } from "./SmoothScroll";

export function Footer() {
  const lenis = useLenis();
  const { brand, contact, footer } = site;

  const backToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0 });
  };

  return (
    <footer id="visit" className="relative scroll-mt-20 border-t border-gold/15 bg-surface">
      <div className="mx-auto max-w-6xl px-5 pt-24 pb-10 md:px-10 md:pt-36">
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow text-gold">Visit {brand.name}</p>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] font-medium text-ivory md:text-7xl">
            {footer.statement}
          </h2>
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
            <MagneticButton href={whatsappLink()} external>
              {footer.orderCta}
            </MagneticButton>
            <button
              type="button"
              onClick={backToTop}
              className="rounded-full border border-gold/35 px-8 py-4 text-sm font-medium tracking-[0.16em] text-ivory uppercase transition-colors duration-300 hover:border-gold hover:text-gold-light focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              Back to Top ↑
            </button>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-12 border-t border-gold/15 pt-14 md:grid-cols-3 md:gap-10">
          <div>
            <p className="font-display text-2xl tracking-[0.18em] text-ivory uppercase">
              {brand.name}
            </p>
            <p className="mt-2 text-[0.6rem] font-medium tracking-[0.34em] text-gold uppercase">
              {brand.subtitle}
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-taupe">{brand.tagline}</p>
          </div>

          <div>
            <h3 className="eyebrow text-gold">Hours &amp; Location</h3>
            <dl className="mt-6 space-y-2 text-sm">
              {contact.hours.map((slot) => (
                <div key={slot.days} className="flex justify-between gap-6 md:max-w-xs">
                  <dt className="text-taupe">{slot.days}</dt>
                  <dd className="text-ivory">{slot.time}</dd>
                </div>
              ))}
            </dl>
            <address className="mt-6 text-sm leading-relaxed text-taupe not-italic">
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div>
            <h3 className="eyebrow text-gold">Connect</h3>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <FooterLink href={whatsappLink()}>WhatsApp</FooterLink>
              </li>
              <li>
                <FooterLink href={`https://instagram.com/${contact.instagramHandle}`}>
                  Instagram @{contact.instagramHandle}
                </FooterLink>
              </li>
              <li>
                <FooterLink href={`mailto:${contact.email}`}>{contact.email}</FooterLink>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 border-t border-gold/10 pt-8 text-center text-xs tracking-wide text-taupe">
          © {new Date().getFullYear()} {brand.name} All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-ivory underline decoration-gold/0 underline-offset-4 transition-colors duration-300 hover:text-gold-light hover:decoration-gold"
    >
      {children}
    </a>
  );
}
