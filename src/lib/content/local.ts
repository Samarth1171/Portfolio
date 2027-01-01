import { siteCopy } from "@/lib/copy";
import {
  canvasPhotoSchema,
  experimentSchema,
  postSchema,
  projectSchema,
} from "./schemas";
import type { ContentRepository } from "./repository";
import type { CanvasPhoto, Experiment, Post, Project, SocialLink } from "./types";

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
    x: 36,
    y: 36,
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
    x: 600,
    y: 8,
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
    x: 1148,
    y: 48,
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
    x: 36,
    y: 760,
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
    x: 1150,
    y: 760,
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
    x: 585,
    y: 820,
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
  {
    slug: "surge",
    title: "Surge",
    summary:
      "An EV charging network app I co-designed with Arnav Verma. It won 1st place at NSUT IEEE Figma Finesse in 2024.",
    category: "Digital product",
    role: "Co-designer",
    featured: false,
    order: 3,
    status: "published",
  },
  {
    slug: "trance",
    title: "Trance",
    summary:
      "A conceptual polaroid camera and printer, modelled in Blender and featured on Yanko Design.",
    category: "3D design",
    role: "[TODO: role]",
    featured: false,
    order: 4,
    status: "published",
  },
  {
    slug: "morph",
    title: "Morph",
    summary:
      "A modular game console concept in Blender. Tokens switch its visual style between 8-bit, 16-bit and dot matrix.",
    category: "3D design",
    role: "[TODO: role]",
    featured: false,
    order: 5,
    status: "published",
  },
  {
    slug: "sheetan",
    title: "SHEETAN",
    summary:
      "Matka kulfi packaging with halftone and risograph effects made in Illustrator and Photoshop, shown in Blender mockups.",
    category: "Packaging design",
    role: "[TODO: role]",
    featured: false,
    order: 6,
    status: "published",
  },
  {
    slug: "log",
    title: "लोग",
    summary:
      "Typography meets acrylic paint, mixing English and Hindi letters to portray the people and cultures of major Indian cities.",
    category: "Graphic design · Art",
    role: "[TODO: role]",
    featured: false,
    order: 7,
    status: "published",
  },
  {
    slug: "chaaya",
    title: "Chaaya",
    summary:
      "An interactive 3D website with seven rooms based on zine settings, exploring how a place’s unwritten rules shape people.",
    category: "Interactive 3D",
    role: "[TODO: role]",
    featured: false,
    order: 8,
    status: "published",
  },
].map((project) => projectSchema.parse(project));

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

const socialLinks: SocialLink[] = [
  { platform: "behance", label: "Behance ↗", enabled: false },
  { platform: "instagram", label: "Instagram ↗", enabled: false },
  { platform: "x", label: "X / Twitter ↗", enabled: false },
  {
    platform: "github",
    label: siteCopy.github,
    url: siteCopy.githubUrl,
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
};
