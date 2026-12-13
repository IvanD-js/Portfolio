import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact({ t }) {
  const form = useRef();

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false
  });

  const sendEmail = async (e) => {
    e.preventDefault();

    setStatus({
      loading: true,
      success: false,
      error: false
    });

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      form.current.reset();

      setStatus({
        loading: false,
        success: true,
        error: false
      });
    } catch {
      setStatus({
        loading: false,
        success: false,
        error: true
      });
    }
  };

  return (
    <section id="contact" className="section-wrap bg-[rgba(17,17,19,0.55)]">
      <div className="container-custom grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <span className="mb-3 inline-flex text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {t.label}
          </span>

          <h2 className="section-title">
            {t.title}
          </h2>

          <p className="section-subtitle">
            {t.description}
          </p>

          <div className="mt-8 card-shell p-6">
            <p className="text-sm text-[var(--muted)]">{t.email}</p>

            <a
              href="mailto:ivandev25@gmail.com"
              className="mt-2 inline-flex text-white transition hover:text-[var(--accent)]"
            >
              ivandev25@gmail.com
            </a>
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="card-shell p-6 md:p-8">
          <div className="grid gap-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm text-[var(--muted)]">
                {t.name}
              </label>

              <input
                id="contact-name"
                name="user_name"
                type="text"
                required
                placeholder={t.namePlaceholder}
                className="input-shell"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm text-[var(--muted)]">
                {t.email}
              </label>

              <input
                id="contact-email"
                name="user_email"
                type="email"
                required
                placeholder={t.emailPlaceholder}
                className="input-shell"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm text-[var(--muted)]">
                {t.message}
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="6"
                required
                placeholder={t.messagePlaceholder}
                className="input-shell resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status.loading}
              className="btn-primary w-fit disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status.loading ? t.sending : t.send}
            </button>

            {status.success && (
              <p role="status" className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
                {t.success}
              </p>
            )}

            {status.error && (
              <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                {t.error}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}