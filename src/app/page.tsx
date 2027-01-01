import { HomeWorkspace } from "@/components/home/HomeWorkspace";
import { content } from "@/lib/content";

export default async function HomePage() {
  const [posts, photos, socials] = await Promise.all([
    content.listPosts(),
    content.listCanvasPhotos(),
    content.listSocialLinks(),
  ]);

  return <HomeWorkspace posts={posts} photos={photos} socials={socials} />;
}
