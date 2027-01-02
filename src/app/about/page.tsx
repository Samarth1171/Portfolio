import { Suspense } from "react";
import { AboutView } from "@/components/about/AboutView";
import { AboutSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutSkeleton />}>
      <AboutPageContent />
    </Suspense>
  );
}

async function AboutPageContent() {
  const settings = await content.getSettings();
  return <AboutView aboutPhoto={settings.aboutPhoto} />;
}
