export default function Navbar({ t, language, setLanguage }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(13,13,14,0.82)] backdrop-blur-xl">
      <nav className="container-custom flex h-[72px] items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#hero" className="flex shrink-0 items-center gap-2 sm:gap-3">
          <img
            src="/logo.jpeg"
            alt={t.logo}
            className="h-8 w-auto"
          />

          <span className="text-lg font-bold text-white">
            IvanDev
          </span>
        </a>

        <ul className="hidden items-center gap-5 text-sm text-[var(--muted)] lg:flex xl:gap-8">
          <li>
            <a href="#about" className="transition hover:text-white">
              {t.about}
            </a>
          </li>

          <li>
            <a href="#experience" className="transition hover:text-white">
              {t.experience}
            </a>
          </li>

          <li>
            <a href="#projects" className="transition hover:text-white">
              {t.projects}
            </a>
          </li>

          <li>
            <a href="#contact" className="transition hover:text-white">
              {t.contact}
            </a>
          </li>
        </ul>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <div className="language-switch" role="group" aria-label={t.languageLabel}>
            <button type="button" lang="es" aria-label="Español" aria-pressed={language === "es"}
              onClick={() => setLanguage("es")}>
              ESP
            </button>
            <span aria-hidden="true" className="language-divider">/</span>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}>
              ENG
            </button>
          </div>
          <a href="#contact" className="hidden sm:inline-flex btn-secondary whitespace-nowrap">
            {t.talk}
          </a>
        </div>
      </nav>
    </header>
  );
}