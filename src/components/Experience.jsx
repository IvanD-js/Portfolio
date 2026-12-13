export default function Experience({ t }) {
  return (
    <section
      id="experience"
      className="section-wrap bg-[rgba(17,17,19,0.55)]"
    >
      <div className="container-custom">

        {/* Encabezado de la sección */}
        <div className="mb-12">
          <span className="mb-3 inline-flex text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {t.label}
          </span>

          <h2 className="section-title">
            {t.title}
          </h2>

          <p className="section-subtitle max-w-3xl">
            {t.description}
          </p>
        </div>

        {/* Listado de experiencias profesionales */}
        <div className="grid gap-6">

          {t.items.map((experience) => (
            <article
              key={experience.id}
              className="card-shell p-8"
            >

              {/* Encabezado de cada experiencia */}
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-start">

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {experience.role}
                  </h3>

                  <p className="mt-2 text-[var(--accent)]">
                    {experience.company}
                  </p>
                </div>

                <span className="w-fit shrink-0 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
                  {experience.period}
                </span>

              </div>

              {/* Actividades de cada experiencia */}
              <ul className="mt-6 grid gap-4 text-[var(--muted)] md:grid-cols-2">

                {experience.tasks.map((task, index) => (
                  <li
                    key={`${experience.id}-${index}`}
                    className="rounded-2xl bg-[var(--surface-2)] p-4"
                  >
                    {task}
                  </li>
                ))}

              </ul>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
