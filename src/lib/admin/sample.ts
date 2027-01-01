import { listLocalProjects, localContentRepository } from "@/lib/content/local";
import type { Experiment, Post, Project } from "@/lib/content/types";

export type CommentRecord = {
  id: string;
  page: string;
  sectionId: string;
  text: string;
  name?: string;
  status: "new" | "resolved" | "archived";
  createdAt: string;
};

export type EnquiryRecord = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  createdAt: string;
};

export type ExperienceRecord = {
  id: string;
  organization: string;
  role: string;
  tenure: string;
  description: string;
  order: number;
};

type SampleState = {
  projects: Project[];
  experiments: Experiment[];
  posts: Array<Post & { body: string; tags: string[] }>;
  comments: CommentRecord[];
  enquiries: EnquiryRecord[];
  experiences: ExperienceRecord[];
  socials: Array<{
    platform: string;
    label: string;
    url: string;
    latestPostUrl: string;
    enabled: boolean;
  }>;
};

const globalStore = globalThis as { portfolioSample?: SampleState };

export async function sampleState() {
  if (!globalStore.portfolioSample) {
    const [projects, experiments, posts] = await Promise.all([
      Promise.resolve(listLocalProjects()),
      localContentRepository.listExperiments(),
      localContentRepository.listPosts(),
    ]);
    globalStore.portfolioSample = {
      projects: projects.map((project) => ({ ...project })),
      experiments: experiments.map((experiment) => ({ ...experiment })),
      posts: posts.map((post) => ({ ...post, body: "", tags: [] })),
      comments: [],
      enquiries: [],
      experiences: [
        {
          id: "missout",
          organization: "MissOut",
          role: "Co-founder",
          tenure: "[TODO: start month/year] – [TODO: end date or Present]",
          description:
            "Co-founded a platform where students discover and register for college fest events in Stage, and organisers run events in Backstage.",
          order: 1,
        },
        {
          id: "ncrypt",
          organization: "nCrypt",
          role: "President",
          tenure: "2024 – 2025",
          description:
            "This is the club where I began designing, and I served as its president in 2024–25.",
          order: 2,
        },
      ],
      socials: [
        { platform: "behance", label: "Behance", url: "", latestPostUrl: "", enabled: false },
        { platform: "instagram", label: "Instagram", url: "", latestPostUrl: "", enabled: false },
        { platform: "x", label: "X / Twitter", url: "", latestPostUrl: "", enabled: false },
        {
          platform: "github",
          label: "GitHub",
          url: "https://github.com/Samarth1171",
          latestPostUrl: "",
          enabled: true,
        },
      ],
    };
  }
  return globalStore.portfolioSample;
}
