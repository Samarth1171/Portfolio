"use client";

import { useState, useSyncExternalStore } from "react";
import { getIntroServerSnapshot, isIntroDismissed, subscribeIntro } from "@/lib/intro";
import type { ReactionKind } from "./ReactionPile";
import type {
  CanvasPhoto,
  Experiment,
  Post,
  Project,
  SocialLink,
} from "@/lib/content";
import { FloatingToolbar, type HomeTool } from "./FloatingToolbar";
import {
  AboutMe,
  Homebase,
  PlaygroundPreview,
  ProjectsByMe,
  ScrollWork,
} from "./HomeSections";
import { HomeWorkspace } from "./HomeWorkspace";
import { VisitorTools } from "./VisitorTools";

export function HomeExperience({
  posts,
  photos,
  socials,
  projects,
  experiments,
}: {
  posts: Post[];
  photos: CanvasPhoto[];
  socials: SocialLink[];
  projects: Project[];
  experiments: Experiment[];
}) {
  const [tool, setTool] = useState<HomeTool>("select");
  const [zoom, setZoom] = useState(100);
  const [reactions, setReactions] = useState<
    Array<{ id: string; kind: ReactionKind; x: number }>
  >([]);

  const introDismissed = useSyncExternalStore(
    subscribeIntro,
    isIntroDismissed,
    getIntroServerSnapshot,
  );

  const dropReaction = (kind: ReactionKind) => {
    setReactions((current) => [
      ...current,
      { id: crypto.randomUUID(), kind, x: 0 },
    ]);
  };

  return (
    <div className="home-experience pb-[var(--toolbar-clearance)]">
      <HomeWorkspace
        posts={posts}
        photos={photos}
        socials={socials}
        tool={tool}
        onTool={setTool}
        zoom={zoom}
        onZoom={setZoom}
      />
      <ScrollWork />
      <AboutMe />
      <Homebase />
      <ProjectsByMe projects={projects} />
      <PlaygroundPreview experiments={experiments} />
      {introDismissed ? (
        <VisitorTools tool={tool} onTool={setTool} reactions={reactions} />
      ) : null}
      {introDismissed ? (
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
        <FloatingToolbar
          tool={tool}
          onTool={setTool}
          onReact={dropReaction}
          zoom={zoom}
          onZoomOut={() => setZoom((value) => Math.max(50, value === 125 ? 100 : value === 100 ? 75 : 50))}
          onZoomIn={() => setZoom((value) => Math.min(125, value === 50 ? 75 : value === 75 ? 100 : 125))}
          onReset={() => setZoom(100)}
        />
      </div>
      ) : null}
    </div>
  );
}
