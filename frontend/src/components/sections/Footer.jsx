import { NAV_ITEMS, SITE } from "../../lib/site";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-ivory text-brown pt-20 md:pt-28 pb-10 overflow-hidden"
    >
      <div
        aria-hidden
        className="alpana-mark absolute -bottom-40 left-1/2 -translate-x-1/2 w-[820px] h-[820px] opacity-[0.05] pointer-events-none"
      />

      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16 md:mb-20">
          <div className="md:col-span-5">
            <p className="text-overline">House of Kunj</p>
            <p className="mt-5 font-display text-2xl md:text-3xl leading-snug max-w-md">
              A perception studio for hospitality brands that want to be
              remembered, not merely booked.
            </p>
            <p className="mt-6 text-sm text-brown/60 italic">
              {SITE.tagline}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-overline mb-5">Wander</p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    data-testid={`footer-link-${item.label.toLowerCase()}`}
                    className="link-underline text-sm text-brown/80 hover:text-brown"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-overline mb-5">Studio</p>
            <ul className="space-y-3 text-sm text-brown/80">
              <li>{SITE.location}</li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="link-underline"
                  data-testid="footer-email"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp.number}`}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                  data-testid="footer-whatsapp"
                >
                  {SITE.whatsapp.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Massive wordmark */}
        <div
          className="relative select-none"
          aria-hidden
          data-testid="footer-wordmark"
        >
          <h2 className="font-display italic text-[22vw] leading-[0.85] tracking-editorial-tight text-earth/15">
            Kunj
          </h2>
        </div>

        <div className="editorial-rule mt-6" />

        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-brown/60">
          <p data-testid="footer-copy">
            © {new Date().getFullYear()} House of Kunj. Crafted in warm
            ivory and golden hour.
          </p>
          <p className="italic">Designed &amp; developed by House of Kunj.</p>
        </div>
      </div>
    </footer>
  );
}
