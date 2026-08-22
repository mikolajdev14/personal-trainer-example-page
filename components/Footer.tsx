import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { contactDetails } from "@/lib/content";

const quickLinks = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Cennik", href: "#cennik" },
  { label: "Kontakt", href: "#kontakt" },
];

const documents = [
  { label: "Polityka prywatności", href: "#" },
  { label: "Regulamin", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-ink-2">
      <div className="container-shell pb-10 pt-20 sm:pt-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <p className="max-w-[30ch] text-[0.9375rem] leading-relaxed text-fg-muted">
            Trening i odżywianie dopasowane do Twojego życia. Buduj formę mądrze
            i skutecznie.
          </p>

          <nav aria-label="Stopka, szybkie linki">
            <p className="meta">Nawigacja</p>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.9375rem] text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="meta">Kontakt</p>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              <li>
                <a
                  href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                  className="text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                >
                  {contactDetails.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="break-all text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                >
                  {contactDetails.email}
                </a>
              </li>
              {contactDetails.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="group inline-flex items-center gap-1.5 text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                  >
                    {social.label}
                    <ArrowUpRightIcon
                      size={13}
                      weight="light"
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="meta">Dokumenty</p>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {documents.map((document) => (
                <li key={document.label}>
                  <a
                    href={document.href}
                    className="text-fg transition-colors hover:text-accent-text motion-reduce:transition-none"
                  >
                    {document.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The wordmark closes the page at full width. */}
        <p
          aria-hidden="true"
          className="mt-20 select-none font-display text-[19vw] uppercase leading-[0.8] tracking-[-0.03em] text-fg/10 sm:mt-24"
        >
          Coachmate
        </p>

        <p className="mt-8 border-t border-hairline pt-6 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg-muted">
          © {year} CoachMate. Wszelkie prawa zastrzeżone.
        </p>
      </div>
    </footer>
  );
}
