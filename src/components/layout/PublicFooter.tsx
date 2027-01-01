import { SiteFooter } from "@/components/home/HomeSections";
import { content } from "@/lib/content";

export async function PublicFooter() {
  const socials = await content.listSocialLinks();
  return <SiteFooter socials={socials} />;
}
