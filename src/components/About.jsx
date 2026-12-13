export default function About({ t }) {
  return (
    <section id="about" className="section-wrap">
      <div className="container-custom grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="mb-3 inline-flex text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {t.label}
          </span>

          <h2 className="section-title">
            {t.title}
          </h2>
        </div>

        <div className="card-shell p-8">
          <p className="section-subtitle mt-0">
            {t.intro}
          </p>

          <p className="section-subtitle">
            {t.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
              <p className="text-sm text-[var(--muted)]">{t.education}</p>
              <h3 className="mt-2 font-semibold text-white">
                {t.degree}
              </h3>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5">
              <p className="text-sm text-[var(--muted)]">{t.specialization}</p>
              <h3 className="mt-2 font-semibold text-white">
                {t.specializationValue}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}