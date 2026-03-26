export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-shell py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-slate-900 dark:text-white">
              CoachMate
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Trening i odżywianie dopasowane do Twojego życia. Buduj formę
              mądrze i skutecznie.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-100">
              Szybkie linki
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <a href="#o-mnie" className="hover:text-emerald-500">
                  O mnie
                </a>
              </li>
              <li>
                <a href="#uslugi" className="hover:text-emerald-500">
                  Usługi
                </a>
              </li>
              <li>
                <a href="#cennik" className="hover:text-emerald-500">
                  Cennik
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-emerald-500">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-100">
              Kontakt
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>Telefon: +48 555 123 456</li>
              <li>E-mail: kontakt@coachmate.pl</li>
              <li>Instagram: @coachmate.fit</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-100">
              Dokumenty
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <a href="#" className="hover:text-emerald-500">
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-500">
                  Regulamin
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} CoachMate. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
}
