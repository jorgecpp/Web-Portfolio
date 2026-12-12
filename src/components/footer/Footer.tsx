import { getTranslations } from "next-intl/server";
import { Reveal } from "../shared/Reveal";
import { Networks } from "../shared/networks/Networks";

export async function Footer() {
  const t = await getTranslations("Editorial");
  return (
    <footer className="site-footer theme-strike">
      <Reveal className="editorial-container site-footer-inner">
        <div>
          <p className="font-bold">AmidaDev</p>
          <p className="footer-detail">{t("role")}</p>
        </div>
        <Networks />
        <p className="footer-detail">{t("copyright", { year: String(new Date().getFullYear()) })}</p>
      </Reveal>
    </footer>
  );
}
