import { Suspense } from "react";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomePageContent />
    </Suspense>
  );
}

async function HomePageContent() {
  const [posts, photos, socials, projects, experiments, scrollCards] = await Promise.all([
    content.listPosts(),
    content.listCanvasPhotos(),
    content.listSocialLinks(),
    content.listProjects(),
    content.listExperiments(),
    content.listScrollCards(),
  ]);

  return (
    <HomeExperience
      posts={posts}
      photos={photos}
      socials={socials}
      projects={projects}
      experiments={experiments}
      scrollCards={scrollCards}
    />
  );
}
