import { getTranslations } from "next-intl/server";
import { Briefcase, Calendar, ChevronRight, GraduationCap } from "lucide-react";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export async function ProfessionalExperience() {
  const t = await getTranslations("Experience");

  return (
    <section id="estilo-brusco" tabIndex={-1} aria-labelledby="estilo-brusco-title" className="editorial-section theme-strike">
      <div className="editorial-container">
        <span id="experience" className="anchor-alias" aria-hidden="true" />
        {/* Encabezado */}
        <div className="section-intro illustrated-intro">
          <Reveal>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 id="estilo-brusco-title">{t("title")}</h2>
          </Reveal>
          <Reveal className="style-character" float delay={0.15}>
            <Image
              src="/images/urshifu-single-strike.png"
              alt=""
              fill
              sizes="(max-width: 768px) 144px, 240px"
              className="object-contain"
            />
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Línea vertical */}
          <div className="absolute left-5 top-0 h-full w-px bg-amber-400/30" />

          {/* Universidad */}
          <Reveal className="relative mb-12 pl-11 sm:pl-16">
            <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-black">
              <GraduationCap size={18} />
            </div>

            <div className="border-t editorial-border py-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold">
                    {t("student")}
                  </h3>

                  <p className="mt-2 text-xl font-semibold editorial-accent">
                    Universidad Nacional de San Antonio Abad del Cusco
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 editorial-muted">
                  <Calendar size={16} />
                  <span>{t("period", { year: "2023" })}</span>
                </div>
              </div>

              <p className="mt-8 leading-8 editorial-muted">
                {t("studies")}
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("academicProjects")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("databaseDesign")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("practices")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("learning")}
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Experiencia */}
          <Reveal className="relative pl-11 sm:pl-16">
            <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-black">
              <Briefcase size={18} />
            </div>

            <div className="border-t editorial-border py-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold">
                    {t("role")}
                  </h3>

                  <p className="mt-2 text-xl font-semibold editorial-accent">
                    {t("work")}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2 editorial-muted">
                  <Calendar size={16} />
                  <span>{t("period", { year: "2024" })}</span>
                </div>
              </div>

              <p className="mt-8 leading-8 editorial-muted">
                {t("workText")}
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("shop")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("tours")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("persistence")}
                  </span>
                </li>

                <li className="flex gap-3">
                  <ChevronRight
                    size={18}
                    className="mt-1 shrink-0 editorial-accent"
                  />
                  <span className="editorial-muted">
                    {t("deploy")}
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
