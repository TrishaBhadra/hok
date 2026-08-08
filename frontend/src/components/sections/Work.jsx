import useReveal from "../../hooks/useReveal";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../lib/site";

export default function Work() {
  const ref = useReveal();

  return (
    <section
      id="work"
      ref={ref}
      data-testid="work-section"
      className="relative py-[80px] md:py-[120px]"
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20 md:mb-24">
          <div className="lg:col-span-6">
            <p className="text-overline reveal" data-testid="work-overline">
              04 — Selected work
            </p>
            <h2
              className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-brown"
              data-testid="work-headline"
            >
              Selected hospitality
              <span className="italic text-terracotta"> experiences</span>.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="reveal text-base md:text-lg text-brown/75 leading-relaxed">
              Three quiet stories from properties we’ve helped shape — each one
              built around the feeling a guest takes home with them.
            </p>
          </div>
        </div>

        <div className="space-y-24 md:space-y-32">
          {PROJECTS.map((p, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={p.name}
                data-testid={`work-project-${i + 1}`}
                className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""} zoom-wrap soft-shadow`}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-[360px] md:h-[460px] lg:h-[540px] object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reverse ? "lg:order-1 lg:pr-10" : "lg:pl-6"
                  }`}
                >
                  <p className="text-overline mb-4">
                    {String(i + 1).padStart(2, "0")} · {p.type}
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-brown leading-tight tracking-editorial-tight">
                    {p.name}
                  </h3>
                  <div className="mt-4 flex items-center gap-3 text-sm text-brown/60">
                    <span>{p.location}</span>
                    <span className="w-1 h-1 rounded-full bg-earth/40" />
                    <span>{p.year}</span>
                  </div>
                  <p className="mt-6 text-base md:text-lg text-brown/75 leading-relaxed max-w-md">
                    {p.description}
                  </p>
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`work-project-cta-${i + 1}`}
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-editorial-wide font-medium border border-earth/30 text-brown hover:bg-brown hover:text-linen transition-colors duration-500"
                    >
                      {p.cta}
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      data-testid={`work-project-cta-${i + 1}`}
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-editorial-wide font-medium border border-earth/30 text-brown hover:bg-brown hover:text-linen transition-colors duration-500"
                    >
                      {p.cta}
                      <ArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
