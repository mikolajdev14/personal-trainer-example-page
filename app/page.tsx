import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingStars } from "@/components/RatingStars";
import { ContactForm } from "@/components/ContactForm";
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

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-hero-gradient section-spacing"
        >
          <div className="container-shell grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-4 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                Trening personalny premium
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Zbuduj formę życia i pewność siebie z planem, który naprawdę
                działa.
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
                Pomagam zapracowanym osobom osiągnąć trwałą transformację
                sylwetki bez chaosu, skrajnych diet i zgadywania.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#kontakt" variant="primary">
                  Zacznij teraz
                </Button>
                <Button href="#metamorfozy" variant="outline">
                  Zobacz metamorfozy
                </Button>
              </div>

              <dl
                className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
                aria-label="Wskaźniki zaufania"
              >
                {trustMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {metric.label}
                    </dt>
                    <dd className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto max-w-md lg:max-w-lg">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-emerald-400/30 to-indigo-500/30 blur-2xl" />
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80"
                alt="Trener personalny podczas prowadzenia treningu"
                width={720}
                height={900}
                className="rounded-[2rem] border border-white/30 object-cover shadow-2xl"
                priority
              />
            </div>
          </div>
        </section>

        <section id="o-mnie" className="section-spacing">
          <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="O mnie"
                title="Cześć, jestem Mateusz — trener, który stawia na realne efekty"
                description="Od 10 lat prowadzę treningi personalne i współprace online. Łączę naukowe podejście z prostymi rozwiązaniami, które możesz wdrożyć od razu."
              />
              <ul className="mt-6 grid gap-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  🎓 Certyfikowany trener personalny i instruktor przygotowania
                  motorycznego
                </li>
                <li className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  🧠 Specjalizacja: redukcja tkanki tłuszczowej, budowa sylwetki
                  i trening funkcjonalny
                </li>
                <li className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  ❤️ Wartości: konsekwencja, edukacja i długoterminowe nawyki
                  zamiast chwilowych rozwiązań
                </li>
              </ul>
            </div>

            <Image
              src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80"
              alt="Trener personalny prezentujący ćwiczenie"
              width={900}
              height={700}
              className="w-full rounded-3xl border border-slate-200 object-cover shadow-soft dark:border-slate-800"
            />
          </div>
        </section>

        <section
          id="uslugi"
          className="section-spacing bg-white dark:bg-slate-900/40"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="Usługi"
              title="Wybierz formę współpracy dopasowaną do Twojego stylu życia"
              description="Każda usługa obejmuje konkretne wsparcie i jasny plan działania."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                    {formatPrice(service.priceFrom)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="jak-to-dziala" className="section-spacing">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Jak to działa"
              title="Prosty proces, który daje przewidywalne rezultaty"
              description="Bez losowych treningów i przypadkowych diet. Działamy według sprawdzonego schematu."
            />
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-sm font-semibold text-indigo-500">
                    Krok {index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="opinie"
          className="section-spacing bg-white dark:bg-slate-900/40"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="Opinie klientów"
              title="Rezultaty potwierdzone doświadczeniem podopiecznych"
              description="Prawdziwe historie osób, które zmieniły sylwetkę, zdrowie i energię na co dzień."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <RatingStars rating={testimonial.rating} />
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-300">
                    {testimonial.result}
                  </p>
                  <blockquote className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    “{testimonial.quote}”
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="metamorfozy" className="section-spacing">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Metamorfozy"
              title="Przykładowe efekty współpracy"
              description="Galeria przed i po z opisami dla lepszej dostępności i kontekstu."
            />

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {transformations.map((person) => (
                <article
                  key={person.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="grid grid-cols-2">
                    <figure className="relative">
                      <Image
                        src={person.beforeImage}
                        alt={`${person.name} przed metamorfozą`}
                        width={500}
                        height={600}
                        className="h-full w-full object-cover"
                      />
                      <figcaption className="absolute bottom-2 left-2 rounded bg-slate-900/80 px-2 py-1 text-xs text-white">
                        Przed
                      </figcaption>
                    </figure>

                    <figure className="relative">
                      <Image
                        src={person.afterImage}
                        alt={`${person.name} po metamorfozie`}
                        width={500}
                        height={600}
                        className="h-full w-full object-cover"
                      />
                      <figcaption className="absolute bottom-2 left-2 rounded bg-emerald-500/90 px-2 py-1 text-xs text-white">
                        Po
                      </figcaption>
                    </figure>
                  </div>
                  <p className="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {person.name}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cennik"
          className="section-spacing bg-white dark:bg-slate-900/40"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="Cennik"
              title="Pakiety współpracy dopasowane do Twojego poziomu"
              description="Wybierz plan i zacznij działać z jasną strategią treningowo-żywieniową."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-2xl border p-6 transition hover:-translate-y-1 ${
                    plan.recommended
                      ? "border-emerald-400 bg-emerald-50 shadow-soft dark:border-emerald-400/70 dark:bg-emerald-500/10"
                      : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
                  }`}
                  aria-label={`Plan ${plan.name}`}
                >
                  {plan.recommended ? (
                    <p className="mb-3 inline-flex rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Najczęściej wybierany
                    </p>
                  ) : null}
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-xl font-semibold text-indigo-600 dark:text-indigo-300">
                    {plan.price}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {plan.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1 text-emerald-500"
                        >
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href="#kontakt"
                    variant={plan.recommended ? "primary" : "outline"}
                    className="mt-6 w-full"
                  >
                    Wybieram {plan.name}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-spacing">
          <div className="container-shell">
            <SectionHeading
              eyebrow="FAQ"
              title="Najczęściej zadawane pytania"
              description="Jeśli nie znajdziesz odpowiedzi, napisz przez formularz kontaktowy."
            />

            <div className="mt-10 space-y-4">
              {faqItems.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-emerald-300 open:bg-emerald-50/40 dark:border-slate-800 dark:bg-slate-900 dark:open:border-emerald-500/40 dark:open:bg-emerald-500/10"
                >
                  <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-slate-900 marker:hidden dark:text-white">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="float-right text-slate-400 transition group-open:rotate-45 group-open:text-emerald-500"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="blog"
          className="section-spacing bg-white dark:bg-slate-900/40"
        >
          <div className="container-shell">
            <SectionHeading
              eyebrow="Blog"
              title="Poradniki treningowe i żywieniowe"
              description="Krótko, konkretnie i praktycznie — treści, które pomagają wdrażać zmiany od razu."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <article
                  key={post.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                    {post.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    {post.date} · {post.readTime} czytania
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt" className="section-spacing">
          <div className="container-shell grid gap-10 lg:items-stretch lg:grid-cols-[1fr_.9fr]">
            <div>
              <SectionHeading
                eyebrow="Kontakt"
                title="Umów bezpłatną konsultację i zacznij zmianę"
                description="Napisz, jaki jest Twój cel, a przygotuję plan działania dopasowany do Twoich możliwości."
              />
              <div
                id="formularz-kontaktowy"
                className="mt-8 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900"
              >
                <ContactForm />
              </div>
            </div>

            <aside className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Dane kontaktowe
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Odpowiadam na wiadomości od poniedziałku do soboty, zwykle w
                  ciągu 24 godzin.
                </p>

                <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                      ☎
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Telefon
                      </p>
                      <a
                        href="tel:+48555123456"
                        className="font-medium hover:text-emerald-500"
                      >
                        +48 555 123 456
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                      ✉
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        E-mail
                      </p>
                      <a
                        href="mailto:kontakt@coachmate.pl"
                        className="break-all font-medium hover:text-indigo-500"
                      >
                        kontakt@coachmate.pl
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                      ⌖
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Lokalizacja
                      </p>
                      <p className="font-medium">
                        Warszawa + współpraca online w całej Polsce
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Social media
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300"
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
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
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
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-rose-500/50 dark:hover:text-rose-300"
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
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
