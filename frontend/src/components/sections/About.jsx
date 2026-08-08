import useReveal from "../../hooks/useReveal";
import { IMAGES } from "../../lib/site";

export default function About() {
  const ref = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      data-testid="about-section"
      className="relative py-[80px] md:py-[120px]"
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <div className="reveal zoom-wrap soft-shadow">
            <img
              src={IMAGES.aboutPortrait}
              alt="Warm terracotta corridor at golden hour"
              loading="lazy"
              className="w-full h-[420px] md:h-[560px] object-cover"
              data-testid="about-image"
            />
          </div>
          <div
            aria-hidden
            className="hidden lg:block absolute -bottom-6 -right-6 px-5 py-4 bg-earth text-linen soft-shadow"
          >
            <p className="text-overline" style={{ color: "#E9DED2" }}>
              Studio note
            </p>
            <p className="font-display italic text-xl mt-1">
              Quiet · Considered · Warm
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-overline reveal" data-testid="about-overline">
            06 — About the studio
          </p>
          <h2
            className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-brown"
            data-testid="about-headline"
          >
            We shape how properties
            <span className="italic text-terracotta"> are remembered</span>.
          </h2>

          <div className="reveal mt-8 space-y-6 text-base md:text-lg text-brown/80 leading-relaxed">
            <p>
              House of Kunj is a small perception studio for hospitality
              brands that care about atmosphere, emotion, and memory. We
              believe a guest’s experience begins long before the first
              check-in — somewhere between a quiet image and an honest line
              of copy.
            </p>
            <p>
              Through cinematic design, thoughtful storytelling, and
              immersive visuals, we help properties feel unforgettable
              online. We work slowly, on purpose. We work with very few
              people each year, on purpose.
            </p>
          </div>

          <div className="reveal mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <p className="font-display text-3xl md:text-4xl text-brown">
                09
              </p>
              <p className="mt-1 text-xs uppercase tracking-editorial-wide text-brown/60">
                Studios shaped
              </p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-brown">
                06
              </p>
              <p className="mt-1 text-xs uppercase tracking-editorial-wide text-brown/60">
                Indian regions
              </p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-brown">
                ∞
              </p>
              <p className="mt-1 text-xs uppercase tracking-editorial-wide text-brown/60">
                Golden hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
