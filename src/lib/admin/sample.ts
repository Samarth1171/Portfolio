import { listLocalProjects, localContentRepository } from "@/lib/content/local";
import type { Experiment, Post, Project } from "@/lib/content/types";

export type CommentRecord = {
  id: string;
  page: string;
  sectionId: string;
  text: string;
  name?: string;
  status: "new" | "read" | "resolved" | "archived";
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
  posts: Array<Post & { body: string; tags: string[]; coverSrc?: string; category?: string; order?: number }>;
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
  settings: {
    email: string;
    aboutPhoto?: string;
  };
  scrollCards: Array<{
    id: string;
    word: string;
    caption: string;
    imageSrc: string;
    imageAlt: string;
    order: number;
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
      posts: posts.map((post, index) => ({
        ...post,
        body: "",
        tags: [],
        category: "Writing",
        order: index + 1,
      })),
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
        {
          platform: "behance",
          label: "Behance",
          url: "https://www.behance.net/samarthsaluja1",
          latestPostUrl: "",
          enabled: true,
        },
        { platform: "instagram", label: "Instagram", url: "", latestPostUrl: "", enabled: false },
        {
          platform: "x",
          label: "X / Twitter",
          url: "https://x.com/SamarthSaluja_",
          latestPostUrl: "",
          enabled: true,
        },
      ],
      settings: {
        email: "saluja.samarth07@gmail.com",
        aboutPhoto: "",
      },
      scrollCards: (await localContentRepository.listScrollCards()).map((card) => ({ ...card })),
    };
  }
  return globalStore.portfolioSample;
}
