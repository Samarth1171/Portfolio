import { StubPage } from "@/components/stub/StubPage";
import { siteCopy } from "@/lib/copy";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <StubPage
      title="About"
      description={`Hi, I’m Samarth. Location: ${siteCopy.location}. Handle: ${siteCopy.handle}. The full About layout lands in a later stage.`}
    />
  );
}
