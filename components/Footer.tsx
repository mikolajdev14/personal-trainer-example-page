export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-stone-200 bg-stone-100/60 dark:border-stone-800 dark:bg-stone-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-stone-300/80 to-transparent dark:via-stone-600/50" />
      <div className="container-shell py-10 sm:py-14">
        <div className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-medium text-stone-900 dark:text-stone-50">
              CoachMate
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Trening i odżywianie dopasowane do Twojego życia. Buduj formę
              mądrze i skutecznie.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              Szybkie linki
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li>
                <a
                  href="#o-mnie"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  O mnie
                </a>
              </li>
              <li>
                <a
                  href="#uslugi"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  Usługi
                </a>
              </li>
              <li>
                <a
                  href="#cennik"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  Cennik
                </a>
              </li>
              <li>
                <a
                  href="#kontakt"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              Kontakt
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li>Telefon: +48 555 123 456</li>
              <li>E-mail: kontakt@coachmate.pl</li>
              <li>Instagram: @coachmate.fit</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
              Dokumenty
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-800 dark:hover:text-orange-400"
                >
                  Regulamin
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200/80 pt-6 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-500 sm:mt-12 sm:pt-7">
          © {year} CoachMate. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
}
