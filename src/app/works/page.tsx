import { WorksLibrary } from "@/components/works/WorksLibrary";
import { content } from "@/lib/content";

export const metadata = { title: "Works" };

export default async function WorksPage() {
  const projects = await content.listProjects();
  return <WorksLibrary projects={projects} />;
}
