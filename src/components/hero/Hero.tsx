import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";
import { Networks } from "../shared/networks/Networks";

export async function Hero() {
  const t = await getTranslations("Editorial");

  return (
    <section id="inicio" tabIndex={-1} aria-labelledby="hero-title" className="editorial-section editorial-hero">
      <div className="editorial-container hero-layout">
        <Reveal>
          <span id="home" className="anchor-alias" aria-hidden="true" />
          <p className="eyebrow">Jorge Teves / {t("role")}</p>
          <h1 id="hero-title">{t("title")}</h1>
          <p className="hero-description">{t("description")}</p>
          <div className="hero-actions">
            <a className="editorial-button" href="#proyectos">{t("explore")}</a>
            <a className="editorial-button editorial-button-outline" href="#contacto">{t("contact")}</a>
          </div>
          <Networks />
        </Reveal>
        <Reveal className="hero-mascot" float delay={0.18}>
          <Image
            src="/images/kubfu.png"
            alt=""
            width={336}
            height={336}
            sizes="(max-width: 740px) 176px, (max-width: 1400px) 24vw, 336px"
            loading="eager"
          />
        </Reveal>
      </div>
    </section>
  );
}
