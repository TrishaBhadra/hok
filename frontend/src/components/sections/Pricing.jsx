import useReveal from "../../hooks/useReveal";
import { Check } from "lucide-react";
import { PRICING } from "../../lib/site";

export default function Pricing() {
  const ref = useReveal();

  return (
    <section
      id="pricing"
      ref={ref}
      data-testid="pricing-section"
      className="relative py-[80px] md:py-[120px] bg-beige/40"
    >
      <div
        aria-hidden
        className="alpana-mark absolute -bottom-32 -left-32 w-[480px] h-[480px] opacity-[0.07] pointer-events-none"
      />

      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <p
            className="text-overline reveal"
            data-testid="pricing-overline"
          >
            05 — Investment
          </p>
          <h2
            className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-brown"
            data-testid="pricing-headline"
          >
            Built for ambitious
            <span className="italic text-terracotta"> hospitality </span>
            brands.
          </h2>
          <p className="reveal mt-7 text-base md:text-lg text-brown/75 leading-relaxed">
            Three considered ways to begin a story together. Every project is
            scoped honestly — no hidden retainers, no surprise rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {PRICING.map((tier, i) => (
            <article
              key={tier.name}
              data-testid={`pricing-tier-${tier.name.toLowerCase()}`}
              className={`reveal relative flex flex-col p-8 md:p-10 ${
                tier.highlighted
                  ? "bg-linen gold-glow md:-mt-6 md:mb-0 md:py-14 border border-gold/30"
                  : "bg-linen/70 soft-shadow border border-earth/10"
              }`}
            >
              {tier.highlighted && (
                <span
                  data-testid="pricing-badge-popular"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gold text-linen text-[10px] uppercase tracking-editorial-wide"
                >
                  {tier.badge}
                </span>
              )}

              <p className="text-overline">{`0${i + 1} · ${tier.name}`}</p>
              <h3 className="mt-5 font-display text-3xl md:text-4xl text-brown tracking-editorial-tight">
                {tier.name}
              </h3>
              <p className="mt-3 text-sm text-brown/70 leading-relaxed">
                {tier.blurb}
              </p>

              <div className="my-7 editorial-rule" />

              <p className="font-display text-2xl md:text-3xl text-brown leading-none">
                {tier.price}
              </p>

              <ul className="mt-8 space-y-3 flex-1">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-sm text-brown/80 leading-relaxed"
                  >
                    <Check
                      size={16}
                      className="mt-[3px] shrink-0 text-terracotta"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                data-testid={`pricing-cta-${tier.name.toLowerCase()}`}
                className={`mt-10 inline-flex items-center justify-center px-6 py-3.5 text-xs uppercase tracking-editorial-wide font-medium transition-colors duration-500 ${
                  tier.highlighted
                    ? "bg-gold text-linen hover:bg-terracotta-deep"
                    : "border border-earth/40 text-brown hover:bg-brown hover:text-linen"
                }`}
              >
                Begin a conversation
              </a>
            </article>
          ))}
        </div>

        <p className="text-center mt-12 text-sm italic text-brown/60">
          Custom retainers and post-launch care are available for every tier.
        </p>
      </div>
    </section>
  );
}
