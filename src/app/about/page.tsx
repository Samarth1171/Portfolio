import { Suspense } from "react";
import { AboutView } from "@/components/about/AboutView";
import { AboutSkeleton } from "@/components/ui/Skeleton";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutSkeleton />}>
      <AboutView />
    </Suspense>
  );
}
