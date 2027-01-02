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
    summary: "An event platform for organisers and attendees.",
    category: "Product",
    role: "Co-founder, Product strategy & design",
    featured: true,
    live: true,
    order: 1,
    status: "published",
    metricValue: "4,500+",
    metricLabel: "users",
    overview:
      "I co-founded MissOut and work on product strategy and design. The first decision was what to build: Stage for attendees who need to discover events, register, and show up, and Backstage for organisers who need to run events, manage teams, and check in guests. MissOut now has 4,500+ users.",
    medium: "Digital product",
    timeline: "Nov 2025 – present",
    problem:
      "Attendees need an easy way to discover and register for events, while organisers need to manage their events, registrations, and teams.",
    approach:
      "The product decision was to separate Stage and Backstage, and keep events, registrations, and passes connected. Creation starts with the kind of event: a festival has multiple events, sponsors, and contingents, while a standalone workshop or competition does not need all of that. Team permissions keep each person’s work separate without taking away the organiser’s control. Those choices came from what attendees and organisers needed to do, and from organisers asking what else they could run on MissOut.",
    outcome:
      "MissOut has 4,500+ users. Seeing registrations come in at college festivals was a turning point. Organisers started asking what else they could run on MissOut, and that feedback shaped what the product needed next.",
    coverSrc: "/assets/projects/missout/cover.webp",
    liveUrl: "https://missout.in/",
    team: "Samarth Saluja, Shantanu Borkar, Aryan Puri",
    tools: ["Figma"],
    facts: [
      { label: "Users", value: "4,500+" },
      { label: "Events hosted", value: "100+" },
      { label: "Daily active users", value: "100–200" },
    ],
    gallery: [
      {
        src: "/assets/projects/missout/backstage-home.webp",
        alt: "MissOut Backstage home",
        caption: "Backstage: run events, manage teams, and check in guests.",
      },
      {
        src: "/assets/projects/missout/stage-discover.webp",
        alt: "MissOut Stage discover",
        caption: "Stage: discover events, register, and show up.",
      },
      {
        src: "/assets/projects/missout/create-event-picker.webp",
        alt: "MissOut event type picker",
        caption: "The creation flow starts with the kind of event.",
      },
      {
        src: "/assets/projects/missout/access-control.webp",
        alt: "MissOut team access",
        caption: "Permissions keep each team member’s work separate.",
      },
      {
        src: "/assets/projects/missout/missout-tshirt.webp",
        alt: "MissOut tee",
        caption: "MissOut tee.",
      },
      {
        src: "/assets/projects/missout/missout-bus-stand.webp",
        alt: "MissOut poster at a bus stand",
        caption: "Spotted at a bus stand.",
      },
      {
        src: "/assets/projects/missout/missout-on-stage.webp",
        alt: "MissOut on stage",
        caption: "MissOut at a live event.",
      },
      {
        src: "/assets/projects/missout/missout-samarth-standee.webp",
        alt: "Samarth with a MissOut standee",
        caption: "MissOut standee.",
      },
    ],
    decisions: [
      {
        title: "Start with the kind of event.",
        body: "A festival has multiple events, sponsors, and contingents. A standalone workshop or competition does not need all of that. The creation flow starts with that choice, instead of a long form.",
        imageSrc: "/assets/projects/missout/create-event-picker.webp",
        imageAlt: "Choosing the kind of event in MissOut",
      },
      {
        title: "Give teams the right access.",
        body: "Different people manage different parts of an event. Permissions keep their work separate without taking away the organiser’s control.",
        imageSrc: "/assets/projects/missout/access-control.webp",
        imageAlt: "MissOut access control",
      },
      {
        title: "Check in a guest.",
        body: "The same pass used to register is the pass at the door. Organisers can check a guest in from Backstage.",
        imageSrc: "/assets/projects/missout/backstage-home.webp",
        imageAlt: "MissOut Backstage check-in",
      },
    ],
  },
  {
    slug: "paradym",
    title: "Paradym",
    summary: "An AI research tool I contributed to.",
    category: "AI research",
    role: "Contributor",
    featured: true,
    live: true,
    order: 2,
    status: "published",
    overview:
      "Paradym is an AI research tool. I contributed to the project. [TODO: what Samarth contributed]",
    medium: "Digital product · Research",
  },
  {
    slug: "missout-graphic-design",
    title: "MissOut: Graphic Design",
    summary: "[Placeholder] Graphic and brand design for MissOut.",
    category: "Graphic design",
    role: "Graphic design",
    featured: false,
    live: false,
    order: 3,
    status: "draft",
    overview: "[Placeholder] Overview to be added.",
    problem: "[Placeholder] Context to be added.",
    approach: "[Placeholder] Process to be added.",
    outcome: "[Placeholder] Outcome to be added.",
    medium: "Graphic design",
    coverSrc: "/assets/projects/missout/cover.webp",
  },
  ...behanceProjects.map((project) => ({ ...project, order: project.order + 1 })),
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
    "/assets/behance/surge-ui-ux.webp",
    "/assets/behance/trance-product-design.webp",
    "/assets/behance/sheetan-matka-kulfi-packaging.webp",
    "/assets/behance/oasis-esya-23.webp",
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
      aboutPhoto: "",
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
  async getProjectDraft(slug) {
    return projects.find((project) => project.slug === slug) ?? null;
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
  async getPostDraft(slug) {
    return posts.find((post) => post.slug === slug) ?? null;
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
