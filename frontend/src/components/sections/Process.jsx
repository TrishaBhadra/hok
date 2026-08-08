import useReveal from "../../hooks/useReveal";
import { PROCESS } from "../../lib/site";

export default function Process() {
  const ref = useReveal();

  return (
    <section
      id="process"
      ref={ref}
      data-testid="process-section"
      className="relative py-[80px] md:py-[120px] bg-beige/40"
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20 md:mb-28">
          <div className="lg:col-span-7">
            <p className="text-overline reveal" data-testid="process-overline">
              03 — The way we work
            </p>
            <h2
              className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-brown"
              data-testid="process-headline"
            >
              A thoughtful process built
              <span className="italic text-terracotta"> around atmosphere</span>
              .
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="reveal text-base md:text-lg text-brown/75 leading-relaxed">
              Four chapters. No agency theatrics. Just a quiet, intentional path
              from your first conversation to the morning of launch.
            </p>
          </div>
        </div>

        <ol className="relative">
          <div
            aria-hidden
            className="absolute left-[14px] md:left-1/2 top-3 bottom-3 w-px bg-earth/25"
          />

          {PROCESS.map((step, i) => {
            const isRight = i % 2 === 1;
            return (
              <li
                key={step.number}
                data-testid={`process-step-${step.number}`}
                className="reveal relative grid grid-cols-[36px_1fr] md:grid-cols-2 gap-6 md:gap-16 py-10 md:py-14"
              >
                <div className="md:hidden flex items-start justify-center">
                  <span className="relative z-10 flex items-center justify-center w-7 h-7 rounded-full bg-terracotta text-linen text-[10px] font-medium">
                    {step.number}
                  </span>
                </div>

                <div
                  className={`${
                    isRight ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"
                  }`}
                >
                  <p className="hidden md:block text-overline mb-3">
                    Chapter {step.number}
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl text-brown leading-tight tracking-editorial-tight">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base md:text-lg text-brown/75 leading-relaxed max-w-md md:inline-block">
                    {step.description}
                  </p>
                </div>

                <div
                  className={`hidden md:flex items-center ${
                    isRight ? "md:col-start-1 md:row-start-1 md:justify-end md:pr-10" : "md:justify-start md:pl-10"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    {isRight && (
                      <span className="font-display italic text-6xl text-terracotta/80 leading-none">
                        {step.number}
                      </span>
                    )}
                    <span className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full border border-earth/30 bg-ivory text-brown font-display text-sm">
                      ✦
                    </span>
                    {!isRight && (
                      <span className="font-display italic text-6xl text-terracotta/80 leading-none">
                        {step.number}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
