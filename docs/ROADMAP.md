# Portfolio — Build Roadmap (v1, 1 Jan 2027)

Note: DITTO Eng Guy's 5-stage plan in the DITTO Team chat (1 Jan 2027) is the build order; it merges stages 1-2 below. Dashboard access: secret slug + owner password (see Decisions).

Source of truth: Samarth's implementation handoff (.md, 1 Jan 2027) + Final UI in Figma (node 44-19 / 51-900). PRD.md v0.1 is superseded wherever they differ.
Code: new repo on Samarth1171, local working copy in "My portfolio" on Samarth's MacBook. No emails in this build. Free tiers only. Social auto-sync deferred.

Every stage ends with a Vercel preview and Samarth's feedback before the next stage starts.

## Stage 1 — Foundation

Owner: Eng Guy (UI designer supports exports)

- Create repo, Next.js + TypeScript setup, push from "My portfolio".
- Export real assets from Figma (face mark, wordmark, illustrations, icons, masks).
- Design tokens + shared components with all states (default, hover, focus, pressed, selected, loading, error, disabled). Smooth, consistent transitions.
  Review: component/states page on preview.

## Stage 2 — Home hero experience

Owner: Eng Guy

- Single navbar (face + name, text tabs, Work with me).
- Opening "Have a look" intro (session-dismissed, reduced-motion, never blocks deep links).
- Figma-style hero: blog feed left panel, canvas with lettering + tagline, contextual right inspector.
- Reactive name hover, two roaming cursors, zoomable photo canvas with selectable tiles.
- Desktop + mobile.
  Review: Home first viewport vs Figma.

## Stage 3 — Visitor tools + rest of Home

Owner: Eng Guy

- Bottom toolbar: select, thumbs-up, "nerd", Comment, Scribble (Escape exits).
- Comments anchored to section IDs, saved privately (UI only until Stage 5 backend).
- Scroll-driven animation right after hero; About me, My homebase, Projects by me, Playground preview, sunflower footer.
  Review: full Home on desktop + mobile.

## Stage 4 — Other pages

Owner: Eng Guy

- Works + project detail (MissOut, Paradym featured; Behance embeds), Playground + experiments, blog articles, About with LinkedIn-style Experience, Contact with thank-you state.
  Review: all public pages.

## Stage 5 — Backend + dashboard (CMS)

Owner: Eng Guy

- Supabase schema in its own portfolio schema, storage, owner-only Google login, RLS.
- Dashboard: projects, articles, playground, photos, drafts/publish, media, comment moderation, enquiries.
  Review: Samarth adds a real project from the dashboard.

## Stage 6 — QA, security, launch

Owners: Eng Guy (tests, a11y, SEO, perf at 1440/1280/1024/768/390/320), Security Guy (one full review), PM (acceptance checklist sign-off)

- Production deploy on productname.vercel.app; content editing + rollback docs.
  Content Guy writes the website copy (only real facts, placeholders otherwise; Samarth approves). No launch posts or Idea Guy work on this project.

## Rules

- Never invent photos, roles, metrics, dates or testimonials; use clearly marked, editable placeholders.
- Hero: no age, college or job title. Tagline "Learning through experimenting".
- Match Figma exactly; no redesign.

## Pending from Samarth (not blockers)

Setup/canvas photos + captions, project covers and case-study content, experience details, writing, profile links. Location is Mumbai.

## Decisions (Samarth, 1 Jan 2027)

- Location: Mumbai, in both hero and About.
- Handle: @samvetica only.
- Projects: no hardcoded project details; all project content comes from the dashboard/CMS (Samarth will add details).
- Comments: never public. A visitor's comment shows only for them until they refresh, then disappears from the site; it is saved privately to the database for Samarth's dashboard. Still rate-limited and validated against spam.
- After posting, the comment pin shows a clear "Sent to Samarth ✓" state (approved by Samarth).
- Dashboard access (replaces Google sign-in): hard-to-guess secret slug + one owner password, per Samarth. Slug and password hash kept in Vercel env vars (never in the open-source code), login rate-limited, page noindex.
- Repo will be private (Samarth, 1 Jan 2027); keep slug/password in env vars anyway so it can be open-sourced later.
