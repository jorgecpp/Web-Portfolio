import { getTranslations } from "next-intl/server";
import { Reveal } from "../shared/Reveal";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

export async function ContactMe() {
  const t = await getTranslations("Contact");

  return (
    <section id="contacto" tabIndex={-1} aria-labelledby="contacto-title" className="editorial-section theme-strike">
      <div className="editorial-container">
        <span id="contact" className="anchor-alias" aria-hidden="true" />
        {/* Encabezado */}
        <Reveal className="section-intro">
          <p className="eyebrow">
            {t("eyebrow")}
          </p>

          <h2 id="contacto-title">
            {t("title")}
          </h2>


          <p className="mt-8 text-lg editorial-muted">
            {t("intro")}
          </p>
        </Reveal>

        {/* Contenido */}
        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          {/* Información */}
          <Reveal>
            <h3 className="text-4xl font-bold">
              {t("details")}
            </h3>

            <p className="mt-6 leading-8 editorial-muted">
              {t("availability")}
            </p>

            <div className="mt-12 space-y-8">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 editorial-accent">
                  <Mail />
                </div>

                <div>
                  <h4 className="font-semibold">
                    {t("email")}
                  </h4>

                  <p className="editorial-muted">
                    jorge.teves.dev@gmail.com
                  <br />
                  <a className="underline underline-offset-4" href="mailto:jorgeluistevespro@gmail.com">jorgeluistevespro@gmail.com</a>
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 editorial-accent">
                  <Phone />
                </div>

                <div>
                  <h4 className="font-semibold">
                    {t("phone")}
                  </h4>

                  <p className="editorial-muted">
                    +51 928 825 262
                  </p>
                </div>
              </div>

              {/* Ubicación */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 editorial-accent">
                  <MapPin />
                </div>

                <div>
                  <h4 className="font-semibold">
                    {t("location")}
                  </h4>

                  <p className="editorial-muted">
                    {t("city")}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Formulario */}
          <Reveal delay={0.1}>
          <form className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm editorial-muted">
                {t("name")}
              </label>

              <input
                id="contact-name"
                type="text"
                placeholder={t("namePlaceholder")}
                className="w-full rounded-xl border editorial-border editorial-surface px-5 py-4 outline-none transition focus:border-amber-400"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm editorial-muted">
                {t("email")}
              </label>

              <input
                id="contact-email"
                type="email"
                placeholder={t("emailPlaceholder")}
                className="w-full rounded-xl border editorial-border editorial-surface px-5 py-4 outline-none transition focus:border-amber-400"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm editorial-muted">
                {t("message")}
              </label>

              <textarea
                id="contact-message"
                rows={6}
                placeholder={t("messagePlaceholder")}
                className="w-full resize-none rounded-xl border editorial-border editorial-surface px-5 py-4 outline-none transition focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-amber-400 py-4 font-semibold text-black shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
            >
              <Send size={18} />
              {t("send")}
            </button>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
