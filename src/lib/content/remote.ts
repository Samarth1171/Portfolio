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
  team?: string | null;
  tagline?: string | null;
  tools?: string[] | null;
  featured: boolean;
  live?: boolean | null;
  live_url?: string | null;
  sort_order: number;
  status: Project["status"];
  overview: string | null;
  medium: string | null;
  timeline?: string | null;
  problem?: string | null;
  approach?: string | null;
  outcome?: string | null;
  facts?: Project["facts"] | null;
  metric_value?: string | null;
  metric_label?: string | null;
  gallery?: Project["gallery"] | null;
  decisions?: Project["decisions"] | null;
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
    team: row.team ?? undefined,
    tagline: row.tagline ?? undefined,
    tools: row.tools ?? undefined,
    featured: row.featured,
    live: row.live ?? undefined,
    liveUrl: row.live_url ?? undefined,
    order: row.sort_order,
    status: row.status,
    overview: row.overview ?? undefined,
    medium: row.medium ?? undefined,
    timeline: row.timeline ?? undefined,
    problem: row.problem ?? undefined,
    approach: row.approach ?? undefined,
    outcome: row.outcome ?? undefined,
    facts: Array.isArray(row.facts) ? row.facts : undefined,
    metricValue: row.metric_value ?? undefined,
    metricLabel: row.metric_label ?? undefined,
    gallery: Array.isArray(row.gallery) ? row.gallery : undefined,
    decisions: Array.isArray(row.decisions) ? row.decisions : undefined,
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
  return portfolioRest<T>(path);
}

export const remoteContentRepository: ContentRepository = {
  async getSettings() {
    const fallback = await localContentRepository.getSettings();
    if (!supabaseConfig()) return fallback;
    try {
      const rows = await portfolioRest<
        Array<{ copy: { email?: string; aboutPhoto?: string } | null }>
      >("site_settings?id=eq.default&select=copy");
      const email = rows[0]?.copy?.email?.trim();
      const aboutPhoto = rows[0]?.copy?.aboutPhoto?.trim();
      return {
        ...fallback,
        email: email || fallback.email,
        aboutPhoto: aboutPhoto || fallback.aboutPhoto,
      };
    } catch {
      return fallback;
    }
  },
  async listProjects() {
    const rows = await published<ProjectRow[]>(
      "projects?status=eq.published&order=sort_order.asc",
      async () => [],
    );
    if (!supabaseConfig()) return localContentRepository.listProjects();
    const local = await localContentRepository.listProjects();
    return rows.map((row) => {
      const project = mapProject(row);
      const seed = local.find((item) => item.slug === project.slug);
      return {
        ...seed,
        ...project,
        live: project.live ?? seed?.live,
        liveUrl: project.liveUrl ?? seed?.liveUrl,
        timeline: project.timeline ?? seed?.timeline,
        problem: project.problem ?? seed?.problem,
        approach: project.approach ?? seed?.approach,
        outcome: project.outcome ?? seed?.outcome,
        facts: project.facts?.length ? project.facts : seed?.facts,
        metricValue: project.metricValue ?? seed?.metricValue,
        metricLabel: project.metricLabel ?? seed?.metricLabel,
        gallery: project.gallery?.length ? project.gallery : seed?.gallery,
        decisions: project.decisions?.length ? project.decisions : seed?.decisions,
        coverSrc:
          seed?.behanceId
            ? seed.coverSrc
            : (project.slug === "missout" || project.slug === "missout-graphic-design") &&
                (!project.coverSrc || project.coverSrc.includes("backstage-home"))
              ? seed?.coverSrc
              : (project.coverSrc ?? seed?.coverSrc),
        team: project.team ?? seed?.team,
        tagline: project.tagline ?? seed?.tagline,
        tools: project.tools?.length ? project.tools : seed?.tools,
      };
    });
  },
  async getProject(slug) {
    const projects = await this.listProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  },
  async getProjectDraft(slug) {
    const published = await this.getProject(slug);
    if (published) return published;
    if (!supabaseConfig()) return localContentRepository.getProjectDraft?.(slug) ?? null;
    try {
      const rows = await portfolioRest<ProjectRow[]>(
        `projects?slug=eq.${encodeURIComponent(slug)}&limit=1`,
      );
      if (!rows[0]) return localContentRepository.getProjectDraft?.(slug) ?? null;
      return mapProject(rows[0]);
    } catch {
      return localContentRepository.getProjectDraft?.(slug) ?? null;
    }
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
      let rows: Array<{
        slug: string;
        title: string;
        excerpt: string;
        published_at: string | null;
        cover_path: string | null;
        body?: string | null;
        category?: string | null;
        sort_order?: number | null;
        status: Post["status"];
      }>;
      try {
        rows = await portfolioRest("posts?status=eq.published&order=sort_order.asc,published_at.desc");
      } catch {
        rows = await portfolioRest(
          "posts?status=eq.published&order=published_at.desc&select=slug,title,excerpt,published_at,cover_path,status",
        );
      }
      return rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        date: row.published_at ?? undefined,
        coverSrc: row.cover_path ?? undefined,
        body: row.body ?? undefined,
        category: row.category ?? undefined,
        order: row.sort_order ?? undefined,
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
  async getPostDraft(slug) {
    const published = await this.getPost(slug);
    if (published) return published;
    if (!supabaseConfig()) return null;
    try {
      const rows = await portfolioRest<
        Array<{
          slug: string;
          title: string;
          excerpt: string;
          published_at: string | null;
          cover_path: string | null;
          body: string | null;
          status: Post["status"];
        }>
      >(`posts?slug=eq.${encodeURIComponent(slug)}&limit=1`);
      const row = rows[0];
      if (!row) return null;
      return {
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        date: row.published_at ?? undefined,
        coverSrc: row.cover_path ?? undefined,
        body: row.body ?? undefined,
        status: row.status,
      };
    } catch {
      return null;
    }
  },
  listCanvasPhotos: () => localContentRepository.listCanvasPhotos(),
  async listScrollCards() {
    const fallback = await localContentRepository.listScrollCards();
    if (!supabaseConfig()) return fallback;
    try {
      const rows = await portfolioRest<
        Array<{
          id: string;
          word: string;
          caption: string;
          image_path: string | null;
          image_alt: string;
          sort_order: number;
        }>
      >("scroll_cards?status=eq.published&order=sort_order.asc");
      if (rows.length === 0) return fallback;
      return rows.map((row) => ({
        id: row.id,
        word: row.word,
        caption: row.caption,
        imageSrc: (row.image_path || fallback[0]?.imageSrc || "").replace(
          /\/assets\/behance\/([^/]+)\.(png|jpg)$/,
          "/assets/behance/$1.webp",
        ),
        imageAlt: row.image_alt || row.word,
        order: row.sort_order,
      }));
    } catch {
      return fallback;
    }
  },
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
      >("social_links?enabled=eq.true&platform=in.(behance,instagram,x)");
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
