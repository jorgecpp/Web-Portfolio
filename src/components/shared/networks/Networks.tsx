import { getTranslations } from "next-intl/server";
import { contactEmail } from "@/src/data/contact";
import { IconGitHub, IconLinkedIn, IconEmail } from "../../icons";

export async function Networks() {
  const t = await getTranslations("Editorial");
  return (
    <div className="network-links">
      <a href="https://github.com/jorgecpp" aria-label="GitHub"><IconGitHub /></a>
      <a href="https://www.linkedin.com/in/jorge-teves-16b333417/" aria-label="LinkedIn"><IconLinkedIn /></a>
      <a href={`mailto:${contactEmail}`} aria-label={t("email")}><IconEmail /></a>
    </div>
  );
}
