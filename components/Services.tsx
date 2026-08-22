import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";
import { cn, formatPrice } from "@/lib/utils";

/*
  Four services, four cells, no filler tile.
  Row 1: 7 + 5   Row 2: 4 + 3 under the 5-wide cell that spans both rows.
*/
const cellPlacement = [
  "lg:col-span-7 lg:row-span-1",
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-4 lg:row-span-1",
  "lg:col-span-3 lg:row-span-1",
];

export function Services() {
  return (
    <section
      id="uslugi"
      className="section-spacing border-t border-hairline bg-ink-2"
    >
      <div className="container-shell">
        <Reveal>
          <h2 className="display-lg max-w-[14ch] text-fg">
            Cztery formy współpracy
          </h2>
        </Reveal>
        <Reveal index={1}>
          <p className="lede mt-6">
            Każda obejmuje konkretne wsparcie i jasny plan działania.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px bg-[color:var(--hairline)] lg:grid-cols-12 lg:grid-rows-[23rem_23rem] lg:gap-px">
          {services.map((service, index) => {
            const isAccent = service.tone === "accent";

            return (
              <Reveal
                key={service.title}
                index={index}
                className={cn("min-h-[19rem]", cellPlacement[index])}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-9",
                    isAccent
                      ? "bg-accent text-accent-ink"
                      : service.image
                        ? "bg-ink text-[#F4F4F1]"
                        : "bg-ink text-fg",
                  )}
                >
                  {service.image ? (
                    <>
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25"
                      />
                    </>
                  ) : null}

                  <div className="relative">
                    <h3 className="display-md max-w-[14ch]">{service.title}</h3>
                    <p
                      className={cn(
                        "mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed",
                        isAccent
                          ? "text-accent-ink/80"
                          : service.image
                            ? "text-[#F4F4F1]/75"
                            : "text-fg-muted",
                      )}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div className="relative mt-10 flex items-end justify-between gap-4">
                    <p
                      className={cn(
                        "font-mono text-[0.6875rem] uppercase tracking-[0.16em]",
                        isAccent
                          ? "text-accent-ink"
                          : service.image
                            ? "text-[#F4F4F1]"
                            : "text-accent-text",
                      )}
                    >
                      {formatPrice(service.priceFrom)}
                    </p>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-px w-10 origin-right transition-transform duration-500 ease-out group-hover:scale-x-[2.2] motion-reduce:transition-none",
                        isAccent
                          ? "bg-accent-ink/50"
                          : service.image
                            ? "bg-[#F4F4F1]/60"
                            : "bg-accent",
                      )}
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
