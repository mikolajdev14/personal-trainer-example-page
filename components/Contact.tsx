import {
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
} from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { contactDetails } from "@/lib/content";

const channels = [
  {
    icon: PhoneIcon,
    label: "Telefon",
    value: contactDetails.phone,
    href: `tel:${contactDetails.phone.replace(/\s/g, "")}`,
  },
  {
    icon: EnvelopeSimpleIcon,
    label: "E-mail",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
  },
  {
    icon: MapPinIcon,
    label: "Zasięg",
    value: contactDetails.area,
    href: null,
  },
];

export function Contact() {
  return (
    <section id="kontakt" className="section-spacing border-t border-hairline">
      <div className="container-shell grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="display-lg max-w-[12ch] text-fg">
              Bezpłatna konsultacja
            </h2>
          </Reveal>
          <Reveal index={1}>
            <p className="lede mt-6">
              Napisz, jaki jest Twój cel, a przygotuję plan działania dopasowany
              do Twoich możliwości.
            </p>
          </Reveal>

          <Reveal index={2}>
            <ul className="mt-12 border-t border-hairline">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li
                  key={label}
                  className="grid gap-2 border-b border-hairline py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
                >
                  <p className="meta flex items-center gap-2">
                    <Icon size={15} weight="light" aria-hidden="true" />
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-[0.9375rem] text-fg underline decoration-[color:var(--hairline-strong)] underline-offset-4 transition-colors hover:text-accent-text hover:decoration-current motion-reduce:transition-none"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-[0.9375rem] text-fg">{value}</p>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={3}>
            <p className="mt-8 max-w-[46ch] text-sm text-fg-muted">
              {contactDetails.hours}
            </p>
          </Reveal>
        </div>

        <Reveal index={1} className="lg:col-span-7">
          <div className="border border-hairline bg-ink-2 p-7 sm:p-10 lg:p-12">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
