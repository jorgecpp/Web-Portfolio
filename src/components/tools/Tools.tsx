import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { categories } from "@/src/data/categories";
import { Reveal } from "../shared/Reveal";
export async function Tools() {
  const t = await getTranslations("Tools");

  return (
    <section id="estilo-fluido" tabIndex={-1} aria-labelledby="estilo-fluido-title" className="editorial-section theme-rapid">
      <div className="editorial-container">
        <span id="tools" className="anchor-alias" aria-hidden="true" />
        {/* Encabezado */}
        <div className="section-intro illustrated-intro">
          <Reveal>
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 id="estilo-fluido-title">{t("title")}</h2>
            <p className="mt-8 max-w-2xl text-lg editorial-muted">
              {t("intro")}
            </p>
          </Reveal>
          <Reveal className="style-character" float delay={0.15}>
            <Image
              src="/images/urshifu-rapid-strike.webp"
              alt=""
              fill
              sizes="(max-width: 768px) 144px, 240px"
              className="object-contain"
            />
          </Reveal>
        </div>

        {/* Categorías */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal
              key={category.key}
              delay={(index % 3) * 0.07}
              className="border-t editorial-border py-5"
            >
              <h3 className="text-2xl font-bold editorial-accent">
                {t(category.key)}
              </h3>

              <ul className="mt-6 flex flex-wrap gap-3">
                {category.technologies.map(({ name, icon: Icon, color, labelKey }) => (
                  <li
                    key={name}
                    className="tool-badge inline-flex items-center gap-2 rounded-lg border editorial-border editorial-surface px-3 py-1.5 text-sm"
                  >
                    <Icon size={16} color={color} aria-hidden="true" className="shrink-0" />
                    {labelKey ? t(labelKey) : name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Resumen */}
        <Reveal className="mt-16 border editorial-border editorial-surface p-4 sm:p-8 text-center">
          <p className="editorial-muted leading-8">
            {t.rich("summary", { stack: (text) => <span className="font-semibold editorial-accent">{text}</span> })}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
