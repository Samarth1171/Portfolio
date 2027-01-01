# Samarth Saluja Portfolio — PRD (v0.1, 1 Jan 2027)

Owner: DITTO product manager · Status: UI phase (design only, no build yet)

## 1. Goal
Get Samarth hired as a digital product designer. The site must prove product-design skill first, then show range (graphic, 3D, motion, video, traditional art).

## 2. Primary user
Recruiters and design leads, often opening the link on a phone from a DM or application, spending under 60 seconds.
Secondary: peers and founders who explore for fun and leave reactions or comments.

## 3. Success test
A recruiter can tell within 5 seconds who Samarth is (19, BITS Design School, Co-founder at MissOut, digital product designer) and reach a case study in one click.

## 4. Concept
The whole site looks and behaves like a Figma project file: file tabs as the navbar, left panel (layers/pages), right panel (properties/info), one canvas in the middle, bottom toolbar. Figma bounding boxes are the selection style. Face illustration is the logo.
Rules: keep the essence of Figma, never its logo, name or exact icons. Colourful and lively, not black and white. Professional but relaxed. Simple and uncrowded.

## 5. Pages
1. Hero (the project file) — built first, for feedback
2. Works — product case studies (MissOut, Paradym, Surge, etc.)
3. Playground — graphic, 3D, motion, video, art, plus blogs
4. About — intro, skills, experience, a personal "selection" section (inspired by shantanubkr.vercel.app)
5. Contact — enquiry form
6. Dashboard (private, Samarth only)

## 6. Core features
- Bottom toolbar: reactions (thumbs up, shocked), comment tool, navigation tools.
- Comment tool: visitor selects an area, leaves a comment with a name. Comments are anchored to the element, not pixel coordinates, so they survive screen sizes.
- Reactions: no login, one per visitor per page, rate limited.
- Content managed from the dashboard: add projects, blogs, Behance embeds (Behance per-project embed code), see comments and contact enquiries.
- "Something new posted" badge for Instagram, X, Behance.
- Layers panel is the navigation: clicking a frame (e.g. Surge, Trance) zooms the canvas to it.
- Properties panel is project info: selecting a project frame shows role, tools, timeline, team.
- About page experience shown as Figma-style version history (nCrypt president, Figma Finesse win, MissOut, BITS).
- "Dev Mode" style toggle switches to a plain, fast list view with resume link, for recruiters in a hurry.
- Stretch: live visitor cursors with random names (multiplayer feel), only if it stays free.

## 7. Constraints and decisions
- Free tiers only.
- X API has no free tier for new apps (owned reads cost about $0.001 each and need a card), so default is marking X posts new by hand from the dashboard unless Samarth approves the small cost. Instagram is automatic via Meta's API if the account is Creator/Business. Behance's public API is retired; Eng Guy is checking Behance's per-user feed for auto detection, with manual as fallback.
- Comments go through approval in the dashboard before anyone else can see them (spam protection).
- Only Samarth signs in (Google), for the dashboard. Visitors never need an account.
- Mobile: the three-panel layout collapses; panels become sheets and the canvas fills the screen.
- Animations must never block reaching the work; respect reduced-motion settings.

## 8. Phases
1. UI: hero page, then feedback, then remaining pages, with a full design system (buttons, states, tokens) ready for handoff. ← now
2. Build: site + dashboard + comments/reactions.
3. Security review, then launch.

## 9. Open questions
- Hero copy v1 drafted by DITTO Content Guy in the DITTO Team chat (1 Jan 2027).
- Are visitor comments public to all visitors (multiplayer feel) or private to Samarth?
- Setup photos and content for each project (pending from Samarth).
