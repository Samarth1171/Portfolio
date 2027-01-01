import { HomeExperience } from "@/components/home/HomeExperience";
import { content } from "@/lib/content";

export default async function HomePage() {
  const [posts, photos, socials, projects, experiments] = await Promise.all([
    content.listPosts(),
    content.listCanvasPhotos(),
    content.listSocialLinks(),
    content.listProjects(),
    content.listExperiments(),
  ]);

  return (
    <HomeExperience
      posts={posts}
      photos={photos}
      socials={socials}
      projects={projects}
      experiments={experiments}
    />
  );
}
