import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingStars } from "@/components/RatingStars";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import {
  blogPosts,
  faqItems,
  pricingPlans,
  processSteps,
  services,
  testimonials,
  transformations,
  trustMetrics,
} from "@/lib/content";
import { formatPrice } from "@/lib/utils";

function IconCertificate() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M8 4.5h8a2 2 0 0 1 2 2v6.2a2 2 0 0 1-.97 1.72l-4.5 2.66a2 2 0 0 1-2.06 0L6.97 14.4A2 2 0 0 1 6 12.7V6.5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.6h5.6M9.2 11.2h3.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="7.25"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="3.35"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M12 20s-6.2-3.8-8.2-7.6C2.3 9.3 3.6 6.4 6.4 5.4c1.7-.6 3.6-.1 4.9 1.2l.7.8.7-.8c1.3-1.3 3.2-1.8 4.9-1.2 2.8 1 4.1 3.9 2.6 6.9C18.2 16.2 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const aboutPoints = [
  {
    icon: IconCertificate,
    text: "Certyfikowany trener personalny i instruktor przygotowania motorycznego",
  },
  {
    icon: IconTarget,
    text: "Specjalizacja: redukcja tkanki tłuszczowej, budowa sylwetki i trening funkcjonalny",
  },
  {
    icon: IconHeart,
    text: "Wartości: konsekwencja, edukacja i długoterminowe nawyki zamiast chwilowych rozwiązań",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 max-w-full overflow-x-hidden">
        <section
          id="home"
          className="relative overflow-hidden border-b border-stone-200/80 bg-mesh-hero dark:border-stone-800/80"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-grid-fine bg-[length:56px_56px] opacity-[0.55] dark:opacity-[0.35]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-orange-400/25 blur-3xl motion-reduce:animate-none dark:bg-orange-500/20 sm:h-96 sm:w-96 animate-hero-blob-a"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-stone-400/25 blur-3xl motion-reduce:animate-none dark:bg-stone-600/20 sm:h-[22rem] sm:w-[22rem] animate-hero-blob-b"
            aria-hidden="true"
          />

          <div className="section-spacing relative">
            <div className="container-shell grid items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
              <div className="mx-auto w-full max-w-[17.75rem] sm:max-w-lg lg:mx-0 lg:max-w-none">
                <Reveal>
                  <p className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-stone-300/85 bg-white/75 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-stone-700 shadow-sm backdrop-blur-md dark:border-stone-700 dark:bg-stone-950/55 dark:text-stone-300 sm:mb-6 sm:px-4 sm:text-[0.62rem] sm:tracking-[0.22em]">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-orange-600 dark:bg-orange-400"
                    />
                    Trening personalny premium
                  </p>
                </Reveal>

                <Reveal delayMs={70}>
                  <h1 className="font-display text-[1.75rem] font-medium leading-[1.12] tracking-tight text-balance text-stone-950 dark:text-stone-50 sm:text-4xl sm:leading-[1.08] md:text-5xl lg:text-[3.35rem]">
                    Zbuduj formę życia i pewność siebie z planem opartym na
                    danych, nie na zgadywaniu.
                  </h1>
                </Reveal>

                <Reveal delayMs={140}>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-400 sm:mt-6 sm:text-lg">
                    Pomagam zapracowanym osobom osiągnąć trwałą transformację
                    sylwetki bez chaosu, skrajnych diet i przypadkowych
                    schematów treningowych.
                  </p>
                </Reveal>

                <Reveal delayMs={200}>
                  <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap">
                    <Button href="#kontakt" variant="primary" className="w-full sm:w-auto">
                      Zacznij teraz
                    </Button>
                    <Button href="#metamorfozy" variant="outline" className="w-full sm:w-auto">
                      Zobacz metamorfozy
                    </Button>
                  </div>
                </Reveal>

                <Reveal delayMs={260}>
                  <dl
                    className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4"
                    aria-label="Wskaźniki zaufania"
                  >
                    {trustMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-stone-200/90 bg-white/80 p-4 shadow-card backdrop-blur-md transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lift motion-reduce:transition-none sm:p-[1.1rem] dark:border-stone-800 dark:bg-stone-950/55 dark:hover:border-stone-600"
                      >
                        <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 sm:text-[0.62rem] sm:tracking-[0.16em]">
                          {metric.label}
                        </dt>
                        <dd className="mt-1.5 font-display text-xl font-medium text-stone-950 dark:text-stone-50 sm:mt-2 sm:text-2xl">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>

              <Reveal delayMs={120} className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm md:max-w-md lg:mx-0 lg:max-w-none">
                <div className="relative isolate">
                  <div
                    className="absolute -inset-1 -z-10 rounded-[1.75rem] bg-gradient-to-br from-orange-300/45 via-stone-200/45 to-transparent blur-2xl dark:from-orange-500/35 dark:via-stone-800/60 dark:to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute -bottom-10 -left-10 -z-10 h-44 w-44 rounded-full border border-stone-200/70 bg-white/30 dark:border-stone-700 dark:bg-stone-900/40" />
                  <div className="absolute -right-6 -top-8 -z-10 h-32 w-32 rounded-full border border-orange-200/70 bg-orange-50/70 dark:border-orange-500/30 dark:bg-orange-950/30" />

                  <div className="overflow-hidden rounded-[1.2rem] border border-stone-200/85 bg-white shadow-lift ring-1 ring-stone-900/5 sm:rounded-[1.6rem] dark:border-stone-700 dark:bg-stone-900 dark:ring-white/10">
                    <Image
                      src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80"
                      alt="Trener personalny podczas prowadzenia treningu"
                      width={720}
                      height={900}
                      className="aspect-[4/5] w-full object-cover transition duration-[1.75s] ease-out hover:scale-[1.03] motion-reduce:transition-none"
                      priority
                    />
                  </div>

                  <div className="pointer-events-none absolute inset-x-8 top-[42%] h-px overflow-hidden opacity-75 dark:opacity-60">
                    <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent animate-hero-line dark:via-orange-300/35" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-stone-200/85 bg-white/90 p-3 text-[0.7rem] leading-snug text-stone-600 shadow-card backdrop-blur-md dark:border-stone-700 dark:bg-stone-950/75 dark:text-stone-400 sm:-bottom-5 sm:left-6 sm:right-6 sm:rounded-xl sm:p-4 sm:text-xs lg:left-auto lg:right-6 lg:w-[min(100%,280px)]">
                    <p className="font-semibold text-stone-900 dark:text-stone-50">
                      Tygodniowy monitoring postępów
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Bez zgadywania: korekty planu, objętości i regeneracji na
                      bieżąco.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="o-mnie" className="section-spacing">
          <div className="container-shell grid gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="O mnie"
                  title="Cześć, jestem Mateusz — trener, który stawia na realne efekty"
                  description="Od 10 lat prowadzę treningi personalne i współprace online. Łączę naukowe podejście z prostymi rozwiązaniami, które możesz wdrożyć od razu."
                />
              </Reveal>
              <ul className="mt-8 grid gap-3 sm:mt-9">
                {aboutPoints.map(({ icon: Icon, text }) => (
                  <Reveal key={text}>
                    <li className="group flex gap-3 rounded-xl border border-stone-200/90 bg-white p-3 shadow-sm transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-card motion-reduce:transition-none sm:gap-4 sm:p-4 dark:border-stone-800 dark:bg-stone-950 dark:hover:border-stone-600">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-orange-200/80 bg-orange-50 text-orange-900 transition group-hover:border-orange-300 group-hover:bg-orange-100/80 sm:h-11 sm:w-11 dark:border-orange-500/35 dark:bg-orange-500/10 dark:text-orange-200 dark:group-hover:border-orange-400/45">
                        <Icon />
                      </span>
                      <p className="min-w-0 flex-1 text-[0.8125rem] leading-relaxed text-stone-700 dark:text-stone-300 sm:text-sm">
                        {text}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal>
              <div className="relative">
                <div
                  className="absolute -inset-4 -z-10 rounded-[1.75rem] bg-gradient-to-tr from-stone-200/80 to-transparent blur-2xl dark:from-stone-800/80"
                  aria-hidden="true"
                />
                <Image
                  src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80"
                  alt="Trener personalny prezentujący ćwiczenie"
                  width={900}
                  height={700}
                  className="w-full rounded-[1.5rem] border border-stone-200/90 object-cover shadow-card transition duration-[1.6s] ease-out hover:scale-[1.02] motion-reduce:transition-none dark:border-stone-800"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="uslugi"
          className="section-spacing border-y border-stone-200/80 bg-stone-100/50 dark:border-stone-800/80 dark:bg-stone-900/25"
        >
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Usługi"
                title="Wybierz formę współpracy dopasowaną do Twojego stylu życia"
                description="Każda usługa obejmuje konkretne wsparcie i jasny plan działania."
              />
            </Reveal>
            <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:grid-cols-2">
              {services.map((service) => (
                <Reveal key={service.title} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lift motion-reduce:transition-none dark:border-stone-800 dark:bg-stone-950 dark:hover:border-stone-600">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/35 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                    />
                    <h3 className="font-display text-lg font-medium text-stone-950 dark:text-stone-50 sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {service.description}
                    </p>
                    <p className="mt-6 text-sm font-semibold text-orange-900 dark:text-orange-300">
                      {formatPrice(service.priceFrom)}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="jak-to-dziala" className="section-spacing">
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Jak to działa"
                title="Prosty proces, który daje przewidywalne rezultaty"
                description="Bez losowych treningów i przypadkowych diet. Działamy według sprawdzonego schematu."
              />
            </Reveal>
            <div className="relative mt-10 sm:mt-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-[2.15rem] hidden h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent dark:via-stone-600 md:block"
              />
              <ol className="relative grid list-none items-stretch gap-5 p-0 sm:gap-6 md:grid-cols-3">
                {processSteps.map((step, index) => (
                  <li key={step.title} className="list-none">
                    <Reveal className="h-full">
                      <div className="relative flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none dark:border-stone-800 dark:bg-stone-950">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-stone-50 font-display text-sm font-medium text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100">
                            {index + 1}
                          </span>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                            Krok {index + 1}
                          </p>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-medium text-stone-950 dark:text-stone-50 sm:text-xl">
                          {step.title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                          {step.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          id="opinie"
          className="section-spacing border-y border-stone-200/80 bg-stone-100/50 dark:border-stone-800/80 dark:bg-stone-900/25"
        >
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Opinie klientów"
                title="Rezultaty potwierdzone doświadczeniem podopiecznych"
                description="Prawdziwe historie osób, które zmieniły sylwetkę, zdrowie i energię na co dzień."
              />
            </Reveal>
            <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Reveal key={testimonial.name} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none dark:border-stone-800 dark:bg-stone-950">
                    <RatingStars rating={testimonial.rating} />
                    <h3 className="mt-5 text-base font-semibold text-stone-950 dark:text-stone-50">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-orange-900 dark:text-orange-300">
                      {testimonial.result}
                    </p>
                    <blockquote className="mt-4 text-sm leading-relaxed text-stone-600 before:mr-1 before:text-orange-600 before:content-['“'] after:ml-1 after:text-orange-600 after:content-['”'] dark:text-stone-400 dark:before:text-orange-400 dark:after:text-orange-400">
                      {testimonial.quote}
                    </blockquote>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="metamorfozy" className="section-spacing">
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Metamorfozy"
                title="Przykładowe efekty współpracy"
                description="Galeria przed i po z opisami dla lepszej dostępności i kontekstu."
              />
            </Reveal>

            <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-7 md:grid-cols-3">
              {transformations.map((person) => (
                <Reveal key={person.name} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none dark:border-stone-800 dark:bg-stone-950">
                    <div className="grid w-full shrink-0 grid-cols-2 overflow-hidden aspect-[16/10] bg-stone-100 dark:bg-stone-900">
                      <figure className="relative min-h-0">
                        <Image
                          src={person.beforeImage}
                          alt={`${person.name} przed metamorfozą`}
                          fill
                          sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 320px"
                          className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                        />
                        <figcaption className="absolute bottom-2 left-2 rounded-md bg-stone-950/85 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-stone-50 backdrop-blur-sm">
                          Przed
                        </figcaption>
                      </figure>

                      <figure className="relative min-h-0">
                        <Image
                          src={person.afterImage}
                          alt={`${person.name} po metamorfozie`}
                          fill
                          sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 320px"
                          className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                        />
                        <figcaption className="absolute bottom-2 left-2 rounded-md bg-orange-700/92 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white backdrop-blur-sm dark:bg-orange-600/92">
                          Po
                        </figcaption>
                      </figure>
                    </div>
                    <p className="mt-auto border-t border-stone-200/80 px-4 py-3 text-sm font-semibold text-stone-800 dark:border-stone-800 dark:text-stone-200">
                      {person.name}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cennik"
          className="section-spacing border-y border-stone-200/80 bg-stone-100/50 dark:border-stone-800/80 dark:bg-stone-900/25"
        >
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Cennik"
                title="Pakiety współpracy dopasowane do Twojego poziomu"
                description="Wybierz plan i zacznij działać z jasną strategią treningowo-żywieniową."
              />
            </Reveal>
            <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <Reveal key={plan.name} className="h-full">
                  <article
                    className={`relative flex h-full flex-col rounded-2xl border p-5 sm:p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 motion-reduce:transition-none ${
                      plan.recommended
                        ? "border-orange-400/70 bg-white shadow-lift ring-1 ring-orange-500/15 dark:border-orange-500/45 dark:bg-stone-950 dark:ring-orange-400/20"
                        : "border-stone-200/90 bg-white shadow-sm hover:shadow-card dark:border-stone-800 dark:bg-stone-950"
                    }`}
                    aria-label={`Plan ${plan.name}`}
                  >
                    <div className="mb-4 flex min-h-[2.125rem] items-start">
                      {plan.recommended ? (
                        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-orange-700 to-orange-600 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white shadow-sm">
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-white/80"
                          />
                          Najczęściej wybierany
                        </p>
                      ) : null}
                    </div>
                    <h3 className="font-display text-xl font-medium text-stone-950 dark:text-stone-50 sm:text-2xl">
                      {plan.name}
                    </h3>
                    <p className="mt-2 font-display text-lg font-medium text-orange-900 dark:text-orange-300 sm:text-xl">
                      {plan.price}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {plan.description}
                    </p>

                    <ul className="mt-6 flex-1 space-y-2.5 text-sm text-stone-700 dark:text-stone-200">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[0.65rem] font-bold text-orange-900 dark:bg-orange-500/15 dark:text-orange-200"
                          >
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      href="#kontakt"
                      variant={plan.recommended ? "secondary" : "outline"}
                      className="mt-8 w-full"
                    >
                      Wybieram {plan.name}
                    </Button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-spacing">
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title="Najczęściej zadawane pytania"
                description="Jeśli nie znajdziesz odpowiedzi, napisz przez formularz kontaktowy."
              />
            </Reveal>

            <div className="mt-10 space-y-3 sm:mt-12">
              {faqItems.map((faq) => (
                <Reveal key={faq.question}>
                  <details className="group rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm transition-[border-color,box-shadow,background-color] duration-300 open:border-orange-200/90 open:bg-orange-50/35 open:shadow-card sm:p-5 dark:border-stone-800 dark:bg-stone-950 dark:open:border-orange-500/35 dark:open:bg-orange-500/10">
                    <summary className="cursor-pointer list-none pr-10 text-[0.9375rem] font-semibold leading-snug text-stone-950 marker:hidden sm:text-base dark:text-stone-50">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="float-right inline-flex h-8 w-8 -translate-y-0.5 items-center justify-center rounded-full border border-stone-200 text-lg text-stone-500 transition duration-300 group-open:rotate-45 group-open:border-orange-300 group-open:text-orange-800 dark:border-stone-700 dark:text-stone-400 dark:group-open:border-orange-500/40 dark:group-open:text-orange-200"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {faq.answer}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="blog"
          className="section-spacing border-y border-stone-200/80 bg-stone-100/50 dark:border-stone-800/80 dark:bg-stone-900/25"
        >
          <div className="container-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Blog"
                title="Poradniki treningowe i żywieniowe"
                description="Krótko, konkretnie i praktycznie — treści, które pomagają wdrażać zmiany od razu."
              />
            </Reveal>

            <div className="mt-10 grid items-stretch gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Reveal key={post.title} className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lift motion-reduce:transition-none dark:border-stone-800 dark:bg-stone-950 dark:hover:border-stone-600">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-orange-900 dark:text-orange-300">
                      {post.category}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-medium text-stone-950 dark:text-stone-50">
                      {post.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {post.excerpt}
                    </p>
                    <p className="mt-5 text-xs text-stone-500 dark:text-stone-500">
                      {post.date} · {post.readTime} czytania
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-4 inline-flex h-px w-12 bg-gradient-to-r from-orange-600/70 to-transparent transition duration-500 group-hover:w-20 dark:from-orange-400/70"
                    />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt" className="section-spacing">
          <div className="container-shell grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] lg:items-stretch lg:gap-12">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Kontakt"
                  title="Umów bezpłatną konsultację i zacznij zmianę"
                  description="Napisz, jaki jest Twój cel, a przygotuję plan działania dopasowany do Twoich możliwości."
                />
              </Reveal>
              <Reveal>
                <div
                  id="formularz-kontaktowy"
                  className="mt-8 scroll-mt-24 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-card dark:border-stone-800 dark:bg-stone-950 sm:mt-9 sm:scroll-mt-28 sm:p-7"
                >
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <Reveal>
              <aside className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-stone-200/90 bg-gradient-to-b from-white to-stone-50 p-5 shadow-card dark:border-stone-800 dark:from-stone-950 dark:to-stone-950 sm:gap-8 sm:p-7">
                <div>
                  <h3 className="font-display text-lg font-medium text-stone-950 dark:text-stone-50 sm:text-xl">
                    Dane kontaktowe
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    Odpowiadam na wiadomości od poniedziałku do soboty, zwykle w
                    ciągu 24 godzin.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-stone-700 dark:text-stone-200">
                    <li className="flex items-start gap-3 rounded-xl border border-stone-200/90 bg-white/80 p-3 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900/60">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8.5 4.25h7A2.25 2.25 0 0 1 17.75 6.5v11A2.25 2.25 0 0 1 15.5 19.75h-7A2.25 2.25 0 0 1 6.25 17.5v-11A2.25 2.25 0 0 1 8.5 4.25Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <path
                            d="M9.6 16.1h4.8"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                          Telefon
                        </p>
                        <a
                          href="tel:+48555123456"
                          className="font-medium text-stone-900 transition hover:text-orange-800 dark:text-stone-100 dark:hover:text-orange-300"
                        >
                          +48 555 123 456
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 rounded-xl border border-stone-200/90 bg-white/80 p-3 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900/60">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4.75 6.75h14.5v10.5H4.75V6.75Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4.75 7.25 12 12.25l7.25-5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                          E-mail
                        </p>
                        <a
                          href="mailto:kontakt@coachmate.pl"
                          className="break-all font-medium text-stone-900 transition hover:text-orange-800 dark:text-stone-100 dark:hover:text-orange-300"
                        >
                          kontakt@coachmate.pl
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 rounded-xl border border-stone-200/90 bg-white/80 p-3 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-stone-800 dark:bg-stone-900/60">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 21s6.5-4.1 8.2-8.1C21.4 9.7 19.2 7 16 7c-1.6 0-3.1.7-4 1.9L12 9.2 11 8.9C10.1 7.7 8.6 7 7 7 3.8 7 1.6 9.7 3.8 12.9 5.5 16.9 12 21 12 21Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <circle
                            cx="12"
                            cy="11.25"
                            r="2.15"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                          Lokalizacja
                        </p>
                        <p className="font-medium text-stone-900 dark:text-stone-100">
                          Warszawa + współpraca online w całej Polsce
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-stone-200/90 bg-white/80 p-4 dark:border-stone-800 dark:bg-stone-900/60">
                  <p className="text-sm font-semibold text-stone-950 dark:text-stone-50">
                    Social media
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-orange-500/40 dark:hover:text-orange-200"
                      aria-label="Instagram"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        aria-hidden="true"
                        fill="currentColor"
                      >
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.875 2.25a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                      </svg>
                      <span>@coachmate.fit</span>
                    </a>

                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-orange-500/40 dark:hover:text-orange-200"
                      aria-label="Facebook"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        aria-hidden="true"
                        fill="currentColor"
                      >
                        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6h1.7V4.8c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8V11H8v3h2.8v8h2.7Z" />
                      </svg>
                      <span>CoachMate</span>
                    </a>

                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:text-orange-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-orange-500/40 dark:hover:text-orange-200"
                      aria-label="YouTube"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        aria-hidden="true"
                        fill="currentColor"
                      >
                        <path d="M22 12c0 2.5-.3 4.4-.7 5.6-.3 1-.9 1.7-1.9 2-1.2.4-3.5.7-7.4.7s-6.2-.3-7.4-.7c-1-.3-1.6-1-1.9-2C2.3 16.4 2 14.5 2 12s.3-4.4.7-5.6c.3-1 .9-1.7 1.9-2 1.2-.4 3.5-.7 7.4-.7s6.2.3 7.4.7c1 .3 1.6 1 1.9 2 .4 1.2.7 3.1.7 5.6Zm-12.5 3.8 6-3.8-6-3.8v7.6Z" />
                      </svg>
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
