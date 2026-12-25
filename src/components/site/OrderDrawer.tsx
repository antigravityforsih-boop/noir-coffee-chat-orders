import { useEffect } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { orderMessage, site, whatsappLink, type MenuItem } from "@/config/site";

import { MagneticButton } from "./MagneticButton";
import { useLenis } from "./SmoothScroll";

interface OrderDrawerProps {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDrawer({ item, open, onOpenChange }: OrderDrawerProps) {
  const lenis = useLenis();

  // The page behind stays still while the drawer is open.
  useEffect(() => {
    if (!lenis || !open) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis, open]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        data-lenis-prevent
        className="flex w-full flex-col gap-0 overflow-y-auto border-glass bg-surface p-8 sm:max-w-md md:p-10"
      >
        {item ? (
          <>
            <SheetHeader className="space-y-0 text-left">
              <p className="eyebrow text-gold">{item.categories.join(" · ")}</p>
              <SheetTitle className="mt-4 font-display text-4xl leading-tight font-medium text-ivory">
                {item.name}
              </SheetTitle>
              <SheetDescription className="mt-4 text-base leading-relaxed text-taupe">
                {item.description}
              </SheetDescription>
            </SheetHeader>

            <div className="mt-10 border-t border-gold/15 pt-8">
              <h3 className="eyebrow text-taupe">Tasting notes</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.notes.map((note) => (
                  <li
                    key={note}
                    className="rounded-full border border-gold/30 px-4 py-2 text-sm text-ivory"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex items-baseline justify-between border-t border-gold/15 pt-8">
              <span className="eyebrow text-taupe">Price</span>
              <span className="text-gold-gradient font-display text-5xl leading-none">
                {site.brand.currency}
                {item.price}
              </span>
            </div>

            <div className="mt-auto pt-12">
              <MagneticButton
                href={whatsappLink(orderMessage(item))}
                external
                className="w-full"
              >
                {site.footer.orderCta}
              </MagneticButton>
              <p className="mt-4 text-center text-xs text-taupe">
                Opens WhatsApp with your order already typed in.
              </p>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
