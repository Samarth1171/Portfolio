"use client";

import { useState, useSyncExternalStore } from "react";
import { getIntroServerSnapshot, isIntroDismissed, subscribeIntro } from "@/lib/intro";
import type { ReactionKind } from "./ReactionPile";
import type {
  CanvasPhoto,
  Experiment,
  Post,
  Project,
  ScrollCard,
  SocialLink,
} from "@/lib/content";
import { FloatingToolbar, type HomeTool } from "./FloatingToolbar";
import {
  AboutMe,
  Homebase,
  PlaygroundPreview,
  ProjectsByMe,
} from "./HomeSections";
import { ScrollShuffle } from "./ScrollShuffle";
import { HomeWorkspace } from "./HomeWorkspace";
import { ToolbarClearance } from "@/components/layout/ToolbarClearance";
import { ToolbarDock } from "@/components/layout/ToolbarDock";
import { VisitorTools } from "./VisitorTools";

export function HomeExperience({
  posts,
  photos,
  socials,
  projects,
  experiments,
  scrollCards,
}: {
  posts: Post[];
  photos: CanvasPhoto[];
  socials: SocialLink[];
  projects: Project[];
  experiments: Experiment[];
  scrollCards: ScrollCard[];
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
    window.dispatchEvent(new Event("name-mark-react"));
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
      >
        <ScrollShuffle cards={scrollCards} />
        <AboutMe />
        <Homebase />
        <ProjectsByMe projects={projects} />
        <PlaygroundPreview experiments={experiments} />
      </HomeWorkspace>
      {introDismissed ? (
        <VisitorTools tool={tool} onTool={setTool} reactions={reactions} />
      ) : null}
      {introDismissed ? (
      <ToolbarDock>
        <FloatingToolbar
          tool={tool}
          onTool={setTool}
          onReact={dropReaction}
          zoom={zoom}
          onZoomOut={() => setZoom((value) => Math.max(50, value === 125 ? 100 : value === 100 ? 75 : 50))}
          onZoomIn={() => setZoom((value) => Math.min(125, value === 50 ? 75 : value === 75 ? 100 : 125))}
          onReset={() => setZoom(100)}
        />
      </ToolbarDock>
      ) : null}
      {introDismissed ? <ToolbarClearance /> : null}
    </div>
  );
}
