import useReveal from "../../hooks/useReveal";
import { SERVICES } from "../../lib/site";

export default function Services() {
  const ref = useReveal();

  return (
    <section
      id="services"
      ref={ref}
      data-testid="services-section"
      className="relative py-[80px] md:py-[120px]"
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 md:mb-20">
          <div className="lg:col-span-5">
            <p className="text-overline reveal" data-testid="services-overline">
              02 — What we craft
            </p>
            <h2
              className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-brown"
              data-testid="services-headline"
            >
              Digital experiences designed
              <span className="italic text-terracotta"> like hospitality </span>
              itself.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="reveal text-base md:text-lg text-brown/75 leading-relaxed max-w-lg">
              Every page we design is built the way a good property is run —
              with quiet intention, considered details, and a soft, unmistakable
              warmth.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-earth/15">
          {SERVICES.map((service, i) => (
            <article
              key={service.title}
              data-testid={`service-card-${i + 1}`}
              className="reveal group relative bg-linen px-8 md:px-10 py-12 md:py-14 transition-colors duration-700 hover:bg-beige/70"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="font-display italic text-3xl text-terracotta">
                  {service.numeral}
                </span>
                <span className="text-overline opacity-60">
                  {String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-[26px] leading-tight text-brown mb-4 tracking-editorial-tight">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-brown/75 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-10 h-px w-12 bg-terracotta transition-all duration-700 group-hover:w-24" />
            </article>
          ))}

          {/* Last cell — closing editorial card */}
          <article
            data-testid="service-card-closing"
            className="reveal bg-earth text-linen px-8 md:px-10 py-12 md:py-14 flex flex-col justify-between"
          >
            <p className="text-overline" style={{ color: "#E9DED2" }}>
              A note from the studio
            </p>
            <p className="font-display italic text-2xl md:text-3xl leading-snug mt-6">
              “We design for the guest who hasn’t arrived yet.”
            </p>
            <a
              href="#process"
              data-testid="service-card-process-link"
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-editorial-wide text-linen/90 link-underline w-fit"
            >
              See our process
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
