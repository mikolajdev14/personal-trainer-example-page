import Image from "next/image";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { CONTACT_CTA, pricingImage, pricingPlans } from "@/lib/content";
import { cn } from "@/lib/utils";

/* Featured plan first, so reading order matches the visual order of the panel. */
const orderedPlans = [
  ...pricingPlans.filter((plan) => plan.recommended),
  ...pricingPlans.filter((plan) => !plan.recommended),
];

export function Pricing() {
  return (
    <section id="cennik" className="section-spacing border-t border-hairline">
      <div className="container-shell">
        <Reveal>
          <h2 className="display-lg max-w-[15ch] text-fg">
            Pakiety współpracy
          </h2>
        </Reveal>
        <Reveal index={1}>
          <p className="lede mt-6">
            Wybierz plan i zacznij działać z jasną strategią treningowo
            żywieniową.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px bg-[color:var(--hairline)] lg:grid-cols-12 lg:grid-rows-2">
          {orderedPlans.map((plan, index) => {
            const isFeatured = Boolean(plan.recommended);

            return (
              <Reveal
                key={plan.name}
                index={index}
                className={cn(
                  isFeatured
                    ? "lg:col-span-7 lg:row-span-2"
                    : "lg:col-span-5 lg:row-span-1",
                )}
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden p-8 sm:p-10 lg:p-12",
                    isFeatured ? "bg-ink text-[#F4F4F1]" : "bg-ink text-fg",
                  )}
                  aria-label={`Plan ${plan.name}`}
                >
                  {isFeatured ? (
                    <>
                      <Image
                        src={pricingImage.src}
                        alt={pricingImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/50"
                      />
                    </>
                  ) : null}

                  <div className="relative flex flex-1 flex-col">
                    {isFeatured ? (
                      <p className="mb-8 w-fit bg-accent px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent-ink">
                        Najczęściej wybierany
                      </p>
                    ) : null}

                    <h3 className="display-md">{plan.name}</h3>

                    <p
                      className={cn(
                        "mt-4 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl",
                        isFeatured ? "text-accent" : "text-accent-text",
                      )}
                    >
                      {plan.price}
                    </p>

                    <p
                      className={cn(
                        "mt-5 max-w-[42ch] text-[0.9375rem] leading-relaxed",
                        isFeatured ? "text-[#F4F4F1]/75" : "text-fg-muted",
                      )}
                    >
                      {plan.description}
                    </p>

                    <ul
                      className={cn(
                        "mt-10 flex-1 space-y-4 border-t pt-8 text-[0.9375rem]",
                        isFeatured
                          ? "border-white/20 text-[#F4F4F1]/90"
                          : "border-hairline text-fg",
                      )}
                    >
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckIcon
                            size={16}
                            weight="light"
                            aria-hidden="true"
                            className={cn(
                              "mt-1 shrink-0",
                              isFeatured ? "text-accent" : "text-accent-text",
                            )}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      href="#kontakt"
                      variant={isFeatured ? "primary" : "outline"}
                      className="mt-10 w-full"
                    >
                      {CONTACT_CTA}
                    </Button>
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
