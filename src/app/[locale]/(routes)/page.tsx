import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AboutMe } from "@/src/components/aboutMe/AboutMe";
import { ContactMe } from "@/src/components/contactMe/ContactMe";
import { Hero } from "@/src/components/hero/Hero";
import { MyProjects } from "@/src/components/myProjects/MyProjects";
import { ProfessionalExperience } from "@/src/components/professionalExperience/ProfessionalExperience";
import { Reveal } from "@/src/components/shared/Reveal";
import { Tools } from "@/src/components/tools/Tools";
import { routing } from "@/src/i18n/routing";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Editorial");

  return (
    <>
      <Hero />
      <section id="aprendizaje" tabIndex={-1} aria-labelledby="learning-title" className="editorial-section theme-paper">
        <Reveal className="editorial-container editorial-split">
          <h2 id="learning-title">{t("learning")}</h2>
          <ol className="principles">
            <li>{t("principle0")}</li>
            <li>{t("principle1")}</li>
            <li>{t("principle2")}</li>
          </ol>
        </Reveal>
      </section>
      <ProfessionalExperience />
      <Tools />
      <MyProjects />
      <AboutMe />
      <ContactMe />
    </>
  );
}
