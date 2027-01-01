import { StubPage } from "@/components/stub/StubPage";
import { content } from "@/lib/content";

export const metadata = { title: "Works" };

export default async function WorksPage() {
  const projects = await content.listProjects();
  return (
    <StubPage
      title="Works"
      description={
        projects.length === 0
          ? "Digital products, and other things I’ve finished along the way. Project records will load from the content layer once they are published."
          : undefined
      }
    />
  );
}
