import { SiteFooter } from "@/components/home/HomeSections";
import { content } from "@/lib/content";

export async function PublicFooter() {
  const [socials, settings] = await Promise.all([
    content.listSocialLinks(),
    content.getSettings(),
  ]);
  return <SiteFooter socials={socials} email={settings.email} />;
}
