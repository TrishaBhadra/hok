import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LOGO_URL, NAV_ITEMS, SITE } from "../../lib/site";

const WHATSAPP_URL =
  "https://wa.me/918420118185?text=Hi%2C%20I%27d%20like%20to%20book%20a%20discovery%20call%20for%20my%20property.";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const close = () => setOpen(false);
  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "backdrop-blur-md bg-[#F5F0E8]/85 border-b border-[#5C3A2E]/10"
          : "bg-gradient-to-b from-[#2C1810]/55 via-[#2C1810]/25 to-transparent"
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 h-[96px] md:h-[120px] flex items-center justify-between gap-6">
        <a
          href="#top"
          data-testid="nav-logo"
          aria-label="House of Kunj — home"
          className="flex items-center shrink-0"
        >
          <img
            src={LOGO_URL}
            alt="House of Kunj"
            className="h-20 md:h-24 w-auto object-contain"
            data-testid="nav-logo-img"
          />
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-testid={`nav-link-${item.label.toLowerCase()}`}
              className={`link-underline text-sm font-medium transition-colors ${
                scrolled
                  ? "text-brown/80 hover:text-brown"
                  : "text-linen/90 hover:text-linen"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="nav-cta-discovery"
          className={`hidden md:inline-flex items-center justify-center shrink-0 h-20 md:h-24 px-8 text-xs uppercase tracking-editorial-wide font-medium border bg-transparent transition-colors duration-500 ${
            scrolled
              ? "border-brown/60 text-brown hover:border-brown hover:bg-brown hover:text-linen"
              : "border-linen text-linen hover:border-white hover:text-white"
          }`}
        >
          Book a Discovery Call
        </a>
        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden p-2 -mr-2 transition-colors ${
            scrolled ? "text-brown" : "text-linen"
          }`}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div
          data-testid="nav-mobile-menu"
          className="md:hidden bg-ivory/95 backdrop-blur-md border-t border-earth/10 px-6 py-8"
        >
          <div className="flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                data-testid={`nav-mobile-link-${item.label.toLowerCase()}`}
                className="font-display text-2xl text-brown"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              data-testid="nav-mobile-cta"
              className="mt-4 inline-flex items-center justify-center px-5 py-3 text-xs uppercase tracking-editorial-wide font-medium bg-gold text-linen w-fit"
            >
              Book a Discovery Call
            </a>
            <p className="text-xs text-brown/60 mt-2">{SITE.location}</p>
          </div>
        </div>
      )}
    </header>
  );
}
