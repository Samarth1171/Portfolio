import { Suspense } from "react";
import { PlaygroundView } from "@/components/playground/PlaygroundView";
import { PlaygroundSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export const metadata = { title: "Playground" };

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<PlaygroundSkeleton />}>
      <PlaygroundPageContent />
    </Suspense>
  );
}

async function PlaygroundPageContent() {
  const [experiments, posts] = await Promise.all([
    content.listExperiments(),
    content.listPosts(),
  ]);
  return <PlaygroundView experiments={experiments} posts={posts} />;
}
