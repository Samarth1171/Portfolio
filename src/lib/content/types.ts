export type PublishStatus = "draft" | "published" | "archived";

export type ProjectPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type ProjectDecision = {
  title: string;
  body: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  role?: string;
  team?: string;
  tagline?: string;
  featured: boolean;
  live?: boolean;
  liveUrl?: string;
  order: number;
  status: PublishStatus;
  overview?: string;
  medium?: string;
  timeline?: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  facts?: ProjectFact[];
  metricValue?: string;
  metricLabel?: string;
  gallery?: ProjectPhoto[];
  decisions?: ProjectDecision[];
  behanceUrl?: string;
  behanceEmbedUrl?: string;
  behanceId?: string;
  coverSrc?: string;
  coverUrl?: string;
  publishedAt?: string;
  tools?: string[];
};

export function isLiveProject(project: Project) {
  return project.live === true || Boolean(project.liveUrl);
}

export type ScrollCard = {
  id: string;
  word: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  order: number;
};

export type Experiment = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  format?: string;
  coverSrc?: string;
  body?: string;
  order?: number;
  status: PublishStatus;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date?: string;
  readingTime?: number;
  coverSrc?: string;
  body?: string;
  category?: string;
  order?: number;
  status: PublishStatus;
};

export type CanvasPhoto = {
  id: string;
  index: number;
  title: string;
  caption: string;
  alt: string;
  /** TODO: replace with the real photo once supplied. */
  src?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  order: number;
  visible: boolean;
};

export type SocialLink = {
  platform: "behance" | "instagram" | "x" | "github";
  label: string;
  url?: string;
  enabled: boolean;
};

export type SiteSettings = {
  name: string;
  handle: string;
  location: string;
  tagline: string;
  email: string;
  aboutPhoto?: string;
};
