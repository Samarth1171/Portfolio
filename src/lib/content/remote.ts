import { portfolioRest, supabaseConfig } from "@/lib/supabase/server";
import { localContentRepository } from "./local";
import type { ContentRepository } from "./repository";
import type { Experiment, Post, Project } from "./types";

type ProjectRow = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  role: string | null;
  featured: boolean;
  sort_order: number;
  status: Project["status"];
  overview: string | null;
  medium: string | null;
  behance_url: string | null;
  behance_embed_url?: string | null;
  behance_id?: string | null;
  cover_path?: string | null;
  cover_url?: string | null;
  published_at?: string | null;
};

function mapProject(row: ProjectRow): Project {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    role: row.role ?? undefined,
    featured: row.featured,
    order: row.sort_order,
    status: row.status,
    overview: row.overview ?? undefined,
    medium: row.medium ?? undefined,
    behanceUrl: row.behance_url ?? undefined,
    behanceEmbedUrl: row.behance_embed_url ?? undefined,
    behanceId: row.behance_id ?? undefined,
    coverSrc: row.cover_path ?? undefined,
    coverUrl: row.cover_url ?? undefined,
    publishedAt: row.published_at ?? undefined,
  };
}

async function published<T>(path: string, fallback: () => Promise<T>) {
  if (!supabaseConfig()) return fallback();
  try {
    return await portfolioRest<T>(path);
  } catch {
    return fallback();
  }
}

export const remoteContentRepository: ContentRepository = {
  getSettings: () => localContentRepository.getSettings(),
  async listProjects() {
    const rows = await published<ProjectRow[]>(
      "projects?status=eq.published&order=sort_order.asc",
      async () => [],
    );
    if (!supabaseConfig()) return localContentRepository.listProjects();
    if (rows.length === 0) return localContentRepository.listProjects();
    return rows.map(mapProject);
  },
  async getProject(slug) {
    const projects = await this.listProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  },
  async listExperiments() {
    if (!supabaseConfig()) return localContentRepository.listExperiments();
    try {
      const rows = await portfolioRest<
        Array<{
          slug: string;
          title: string;
          summary: string;
          category: string;
          status: Experiment["status"];
        }>
      >("experiments?status=eq.published&order=sort_order.asc");
      if (rows.length === 0) return localContentRepository.listExperiments();
      return rows;
    } catch {
      return localContentRepository.listExperiments();
    }
  },
  async getExperiment(slug) {
    const experiments = await this.listExperiments();
    return experiments.find((experiment) => experiment.slug === slug) ?? null;
  },
  async listPosts() {
    if (!supabaseConfig()) return localContentRepository.listPosts();
    try {
      const rows = await portfolioRest<
        Array<{
          slug: string;
          title: string;
          excerpt: string;
          published_at: string | null;
          status: Post["status"];
        }>
      >("posts?status=eq.published&order=published_at.desc");
      return rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        date: row.published_at ?? undefined,
        status: row.status,
      }));
    } catch {
      return localContentRepository.listPosts();
    }
  },
  async getPost(slug) {
    const posts = await this.listPosts();
    return posts.find((post) => post.slug === slug) ?? null;
  },
  listCanvasPhotos: () => localContentRepository.listCanvasPhotos(),
  async listSocialLinks() {
    if (!supabaseConfig()) return localContentRepository.listSocialLinks();
    try {
      const rows = await portfolioRest<
        Array<{
          platform: "behance" | "instagram" | "x" | "github";
          label: string;
          url: string | null;
          enabled: boolean;
        }>
      >("social_links?enabled=eq.true");
      const links = rows
        .filter((row) => row.url)
        .map((row) => ({
          platform: row.platform,
          label: row.label,
          url: row.url ?? undefined,
          enabled: row.enabled,
        }));
      return links.length > 0 ? links : localContentRepository.listSocialLinks();
    } catch {
      return localContentRepository.listSocialLinks();
    }
  },
};
