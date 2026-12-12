import { getTranslations } from "next-intl/server";
import { LaptopMinimal, Lightbulb, RocketIcon, Users } from "lucide-react";
import { Reveal } from "../shared/Reveal";

export async function AboutMe() {
  const t = await getTranslations("About");

  return (
        <section id="sobre-mi" tabIndex={-1} aria-labelledby="sobre-mi-title" className="editorial-section theme-strike">
            <div className="editorial-container">
                <span id="aboutMe" className="anchor-alias" aria-hidden="true" />

                {/* Encabezado */}
                <Reveal className="section-intro">
                <p className="eyebrow">
                    {t("eyebrow")}
                </p>

                <h2 id="sobre-mi-title">
                    {t("title")}
                </h2>

                </Reveal>

                {/* Descripción */}
                <Reveal className="mt-12 max-w-3xl">
                <p className="text-xl leading-10 editorial-muted">
                    {t("intro")}
                </p>

                <p className="text-xl leading-10 editorial-muted mt-8">
                    {t("approach")}
                </p>
                </Reveal>

                {/* Principios de trabajo */}
                <Reveal className="grid gap-6 mt-16 md:grid-cols-2 lg:grid-cols-4">

                <div className="border-t editorial-border py-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-400/10 border editorial-border flex items-center justify-center editorial-accent">
                        <LaptopMinimal />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold">
                    {t("clean")}
                    </h3>

                    <p className="mt-4 editorial-muted leading-8">
                    {t("cleanText")}
                    </p>
                </div>

                <div className="border-t editorial-border py-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-400/10 border editorial-border flex items-center justify-center editorial-accent">
                        <Lightbulb />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold">
                    {t("innovation")}
                    </h3>

                    <p className="mt-4 editorial-muted leading-8">
                    {t("innovationText")}
                    </p>
                </div>

                <div className="border-t editorial-border py-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-400/10 border editorial-border flex items-center justify-center editorial-accent">
                        <RocketIcon />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold">
                    {t("results")}
                    </h3>

                    <p className="mt-4 editorial-muted leading-8">
                    {t("resultsText")}
                    </p>
                </div>

                <div className="border-t editorial-border py-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-400/10 border editorial-border flex items-center justify-center editorial-accent">
                        <Users />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold">
                    {t("collaboration")}
                    </h3>

                    <p className="mt-4 editorial-muted leading-8">
                    {t("collaborationText")}
                    </p>
                </div>

                </Reveal>

            </div>
        </section>
    );
}
