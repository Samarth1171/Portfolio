import { behanceProjects } from "./behance-seed";
import { siteCopy } from "@/lib/copy";
import {
  canvasPhotoSchema,
  experimentSchema,
  postSchema,
  projectSchema,
} from "./schemas";
import type { ContentRepository } from "./repository";
import type { CanvasPhoto, Experiment, Post, Project, ScrollCard, SocialLink } from "./types";

/**
 * Local seed for stage 1. Projects, experiments, and posts stay empty until
 * the dashboard exists. Photo tiles are replaceable placeholders.
 *
 * TODO: photo 01–06, title, caption and alt text
 * TODO: MissOut / Paradym covers and case-study content from the CMS
 */
const canvasPhotos: CanvasPhoto[] = [
  {
    id: "photo-01",
    index: 1,
    title: "Photo 01",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 01",
    x: 70,
    y: 80,
    width: 288,
    height: 172,
    order: 1,
    visible: true,
  },
  {
    id: "photo-02",
    index: 2,
    title: "Photo 02",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 02",
    x: 980,
    y: 36,
    width: 246,
    height: 154,
    order: 2,
    visible: true,
  },
  {
    id: "photo-03",
    index: 3,
    title: "Photo 03",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 03",
    x: 1840,
    y: 110,
    width: 280,
    height: 172,
    order: 3,
    visible: true,
  },
  {
    id: "photo-04",
    index: 4,
    title: "Photo 04",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 04",
    x: 60,
    y: 1320,
    width: 262,
    height: 167,
    order: 4,
    visible: true,
  },
  {
    id: "photo-05",
    index: 5,
    title: "Photo 05",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 05",
    x: 1860,
    y: 1300,
    width: 268,
    height: 172,
    order: 5,
    visible: true,
  },
  {
    id: "photo-06",
    index: 6,
    title: "Photo 06",
    caption: "Caption coming soon.",
    alt: "Placeholder for photo 06",
    x: 960,
    y: 1460,
    width: 310,
    height: 144,
    order: 6,
    visible: true,
  },
].map((photo) => canvasPhotoSchema.parse(photo));

const projects: Project[] = [
  {
    slug: "missout",
    title: "MissOut",
    summary:
      "Students find college fest events and register in Stage. Organisers run them in Backstage.",
    category: "Product",
    role: "Co-founder",
    featured: true,
    order: 1,
    status: "published",
    overview:
      "MissOut is a platform I co-founded for college fest events. Students use Stage to discover events and register, and organisers use Backstage to run them.",
    medium: "Digital product",
  },
  {
    slug: "paradym",
    title: "Paradym",
    summary: "An AI research tool I contributed to.",
    category: "AI research",
    role: "Contributor",
    featured: true,
    order: 2,
    status: "published",
    overview:
      "Paradym is an AI research tool. I contributed to the project. [TODO: what Samarth contributed]",
    medium: "Digital product · Research",
  },
  ...behanceProjects,
].map((project) => projectSchema.parse(project));

export function listLocalProjects() {
  return projects;
}

const experiments: Experiment[] = [
  {
    slug: "connect-four",
    title: "Connect Four",
    summary: "[TODO: confirm short description]",
    category: "Experiment",
    status: "published",
  },
  {
    slug: "solflower",
    title: "SolFlower",
    summary: "[TODO: confirm short description]",
    category: "Experiment",
    status: "published",
  },
  {
    slug: "chukla",
    title: "Chukla",
    summary: "[TODO: confirm short description]",
    category: "Experiment",
    status: "published",
  },
].map((experiment) => experimentSchema.parse(experiment));
const posts: Post[] = [].map((post) => postSchema.parse(post));

const scrollCards: ScrollCard[] = siteCopy.scrollWords.map((word, index) => ({
  id: `scroll-${index + 1}`,
  word,
  caption: siteCopy.scrollLines[index],
  imageSrc: [
    "/assets/behance/surge-ui-ux.png",
    "/assets/behance/trance-product-design.png",
    "/assets/behance/sheetan-matka-kulfi-packaging.png",
    "/assets/behance/oasis-esya-23.png",
  ][index],
  imageAlt: `${word.replace(".", "")} process photo`,
  order: index + 1,
}));

const socialLinks: SocialLink[] = [
  {
    platform: "behance",
    label: "Behance",
    url: siteCopy.behanceUrl,
    enabled: true,
  },
  { platform: "instagram", label: "Instagram", enabled: false },
  {
    platform: "x",
    label: "X / Twitter",
    url: siteCopy.xUrl,
    enabled: true,
  },
];

export const localContentRepository: ContentRepository = {
  async getSettings() {
    return {
      name: siteCopy.name,
      handle: siteCopy.handle,
      location: siteCopy.location,
      tagline: siteCopy.tagline,
      email: siteCopy.contactEmail,
    };
  },
  async listProjects() {
    return projects.filter((project) => project.status === "published");
  },
  async getProject(slug) {
    return (
      projects.find(
        (project) => project.slug === slug && project.status === "published",
      ) ?? null
    );
  },
  async listExperiments() {
    return experiments.filter((experiment) => experiment.status === "published");
  },
  async getExperiment(slug) {
    return (
      experiments.find(
        (experiment) => experiment.slug === slug && experiment.status === "published",
      ) ?? null
    );
  },
  async listPosts() {
    return posts.filter((post) => post.status === "published");
  },
  async getPost(slug) {
    return (
      posts.find((post) => post.slug === slug && post.status === "published") ?? null
    );
  },
  async listCanvasPhotos() {
    return canvasPhotos
      .filter((photo) => photo.visible)
      .sort((a, b) => a.order - b.order);
  },
  async listSocialLinks() {
    return socialLinks.filter((link) => link.enabled && link.url);
  },
  async listScrollCards() {
    return scrollCards;
  },
};
