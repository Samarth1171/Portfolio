import { Suspense } from "react";
import { ContactView } from "@/components/contact/ContactView";
import { ContactSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactSkeleton />}>
      <ContactPageContent />
    </Suspense>
  );
}

async function ContactPageContent() {
  const [socials, settings] = await Promise.all([
    content.listSocialLinks(),
    content.getSettings(),
  ]);
  return <ContactView socials={socials} email={settings.email} />;
}
