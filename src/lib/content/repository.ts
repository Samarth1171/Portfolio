import type {
  CanvasPhoto,
  Experiment,
  Post,
  Project,
  ScrollCard,
  SiteSettings,
  SocialLink,
} from "./types";

/**
 * Content access boundary. Stage 1 reads local seed data.
 * Stage 4+ swaps the implementation for the portfolio Supabase project
 * without changing page components.
 */
export type ContentRepository = {
  getSettings(): Promise<SiteSettings>;
  listProjects(): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getProjectDraft?(slug: string): Promise<Project | null>;
  listExperiments(): Promise<Experiment[]>;
  getExperiment(slug: string): Promise<Experiment | null>;
  listPosts(): Promise<Post[]>;
  getPost(slug: string): Promise<Post | null>;
  getPostDraft?(slug: string): Promise<Post | null>;
  listCanvasPhotos(): Promise<CanvasPhoto[]>;
  listSocialLinks(): Promise<SocialLink[]>;
  listScrollCards(): Promise<ScrollCard[]>;
};
