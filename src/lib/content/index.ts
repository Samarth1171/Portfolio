import { localContentRepository } from "./local";
import type { ContentRepository } from "./repository";

export type { ContentRepository } from "./repository";
export type {
  CanvasPhoto,
  Experiment,
  Post,
  Project,
  SiteSettings,
  SocialLink,
} from "./types";

/** Swap this for a Supabase repository in a later stage. */
export const content: ContentRepository = localContentRepository;
