import { remoteContentRepository } from "./remote";
import type { ContentRepository } from "./repository";

export type { ContentRepository } from "./repository";
export type {
  CanvasPhoto,
  Experiment,
  Post,
  Project,
  ScrollCard,
  SiteSettings,
  SocialLink,
} from "./types";

/** Reads published Supabase content when the schema is available, otherwise local placeholders. */
export const content: ContentRepository = remoteContentRepository;
