import { motion } from "framer-motion";

export default function Hero({ t }) {
  return (
    <section id="hero" className="section-wrap pt-28 md:pt-36">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-5 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]">
            {t.badge}
          </span>

          <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
            {t.title}
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              {t.viewProjects}
            </a>

            <a href="/Ivan_Romero_CV.pdf" download className="btn-secondary">
              {t.downloadCV}
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="card-shell p-5 text-center">
              <h3 className="text-2xl font-bold text-white">5+</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{t.projectsBuilt}</p>
            </div>

            <div className="card-shell p-5 text-center">
              <h3 className="text-2xl font-bold text-white">2+</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{t.yearsCoding}</p>
            </div>

            <div className="card-shell p-5 text-center">
              <h3 className="text-2xl font-bold text-white">B1</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{t.englishLevel}</p>
            </div>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="card-shell p-7"
        >
          <h2 className="mb-6 text-2xl font-bold text-white">
            {t.summary}
          </h2>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-2)]">
                {t.location}
              </p>
              <p className="mt-2 text-white">{t.city}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-2)]">
                {t.focus}
              </p>
              <p className="mt-2 text-white">
                {t.focusValue}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-2)]">
                {t.stack}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="chip">Java</span>
                <span className="chip">Spring Boot</span>
                <span className="chip">{t.rest}</span>
                <span className="chip">MySQL</span>
                <span className="chip">PostgreSQL</span>
                <span className="chip">MongoDB</span>
                <span className="chip">React</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-2)]">
                {t.availability}
              </p>
              <p className="mt-2 text-white">
                {t.availabilityValue}
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}