export type PublishStatus = "draft" | "published" | "archived";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  role?: string;
  featured: boolean;
  order: number;
  status: PublishStatus;
  overview?: string;
  medium?: string;
  behanceUrl?: string;
  behanceEmbedUrl?: string;
  behanceId?: string;
  coverSrc?: string;
  coverUrl?: string;
  publishedAt?: string;
  tools?: string[];
};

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
  status: PublishStatus;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date?: string;
  readingTime?: number;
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
};
