import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { aboutImage, aboutIntro, aboutPoints } from "@/lib/content";

export function About() {
  return (
    <section id="o-mnie" className="section-spacing">
      <div className="container-shell grid gap-14 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display-lg max-w-[12ch] text-fg">
              Jestem Mateusz
            </h2>
          </Reveal>

          <Reveal index={1}>
            <p className="lede mt-8">{aboutIntro}</p>
          </Reveal>

          <dl className="mt-14 border-t border-hairline">
            {aboutPoints.map((point, index) => (
              <Reveal key={point.title} index={index + 2}>
                <div className="grid gap-2 border-b border-hairline py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                  <dt className="meta pt-1 text-accent-text">{point.title}</dt>
                  <dd className="max-w-[48ch] text-[0.9375rem] leading-relaxed text-fg-muted sm:text-base">
                    {point.text}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal index={1} className="lg:col-span-5">
          {/* Offset downward so the column tops do not line up. */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink-2 lg:mt-20">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover grayscale"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
