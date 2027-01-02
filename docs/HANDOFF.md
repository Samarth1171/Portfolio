# Samarth Saluja — Portfolio Website Implementation Handoff

**For Grok Bot and Cursor.** Build the approved design into a responsive, production-ready portfolio with a fully functional private CMS. This document specifies requirements, behavior and technical architecture, not implementation code.

## 1. Goal and identity

The portfolio should help me get digital product design jobs while showcasing my wider creative practice: graphic design, 3D, motion design, video, experimental products and writing.

- Name: Samarth Saluja.
- Co-founder of MissOut; second-year BITS Design School student.
- Main digital product design projects: MissOut and Paradym.
- Hero tagline: **Learning through experimenting**.
- Do not put my age, college or a redundant job title in the hero.
- Make it a living portfolio that I can update through a dashboard without editing the source code for every new project.
- Do not fabricate personal photographs, project details, roles, metrics, dates, achievements or testimonials.

## 2. Approved Figma design

The latest Final UI is authoritative. Inspect the actual frames, mobile variants, components, typography, spacing, colors, imagery, and states before building.

| Reference | Figma link |
|---|---|
| Complete Final UI | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=51-900) |
| Final Home | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=44-20) |
| About Experience | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=46-566) |
| Dashboard | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=47-644) |
| Design system | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=51-984) |
| Interaction notes | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=24-338) |
| Zoomed-out canvas | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=24-107) |
| Scroll typography | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=36-137) |
| Scroll animation preview | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=36-25) |
| Comment interaction | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=26-160) |
| Scribble interaction | [Open](https://www.figma.com/design/vJ6tJeqNvVAHG00DJ7rokg/Untitled?node-id=35-170) |

Connect Figma MCP using the [official Cursor setup guide](https://help.figma.com/hc/en-us/articles/39889260656407-Cursor-and-Figma-Set-up-the-MCP-server). Inspect screenshots and design context for every final page. Export actual illustrations, logo, masks and icons. Earlier frames are interaction references only; never restore superseded layouts. If Figma access is unavailable, request final exports rather than redesigning. Do not make the private Figma file public to unblock access.

## 3. Visual direction and design system

The experience should evoke opening a designer's Figma file: application-style tabs, panels, canvas, selection boundaries and tools. The essence matters, not copying Figma pixel-for-pixel as a product.

- Grounded, visually clean, professional and relaxed. Avoid generic AI/SaaS aesthetics, excessive information, unnecessary cards, ornamental dividers and randomly placed graphics.
- Core UI palette: cool greys, white and black. No warm beige or cream. Color should be intentional: artwork, intro, cursors, comments, bounding boxes, and sunflower footer.
- Preserve the existing face illustration as the identity mark and approved wordmark styling.
- No redundant eyebrow headings, widely letter-spaced all-caps labels, or random decorative backgrounds.
- Reuse the approved typography, spacing, borders, rounded controls and selection states. Extract exact values from Figma rather than guessing.
- Use distinctive pixel-cut masks, irregular silhouettes and layered imagery on selected project thumbnails. Keep functional controls clear.
- Social links and calls to action should be actual buttons, not bare text hyperlinks.
- Build a shared component system with default, hover, focus, pressed, selected, loading, error and disabled states where relevant. Avoid duplicating navigation, components and entire responsive layouts.
- Keep the latest cleanup: remove stray lines and scribbles from Home. Intentional visitor annotation tools are a separate functionality.

## 4. Routes and navigation

Suggested routes: Home (/), Works (/works), individual projects (/works/[slug]), Playground (/playground), individual experiments (/playground/[slug]), articles (/blog/[slug]), About (/about), Contact (/contact), private dashboard (/admin).

All public pages should feel part of the same application-inspired visual system. Support browser back/forward, direct deep links and refresh.

Only one top navbar. Use Figma-like text file tabs: straight edges, subtle separators, selected tab styling, no icons in tabs. Place the face illustration beside Samarth Saluja on the left; Home, Works, Playground, About and Contact in the navigation; Work with me button on the right linking to Contact. Use the approved mobile navigation treatment without clipping or overflowing.

## 5. Opening experience

When a visitor first opens Home, display a fullscreen introductory composition with **Samarth Saluja** centered and a **Have a look** button. Use a few large, cohesive illustrations around the perimeter, inspired by the reference; keep the name and CTA clear. Avoid scattered clip-art.

Clicking/tapping Have a look should smoothly reveal the Figma-style interface, as if the workspace has assembled or opened into view. Use purposeful translation, scale and opacity. The transition must not act as a long artificial loading sequence. Remember dismissing it during the session. Direct links to projects should not be blocked by the intro. Provide a reduced-motion version and keyboard accessibility. The main site should remain readable without animation.

## 6. Home — final section order

1. Hero workspace
2. Dedicated scroll-driven animation
3. About me
4. My homebase
5. Projects by me
6. Playground preview
7. Footer

This order applies to desktop and mobile. The scroll animation must immediately follow the hero, not Projects by me.

### 6.1 Figma-style hero

The first viewport is the workspace itself rather than a generic landing page inside a dashboard.

**Left panel:** writing/blog feed, not a duplicated navbar or generic layers list. Show published article titles and relevant metadata. Open an article on click.

**Center canvas:** approved Samarth Saluja lettering and artwork, Learning through experimenting tagline and CTA below the name. Use cool-grey work surface, genuine-looking Figma selection boxes and handles. Keep the rest of the canvas quiet.

**Right inspector:** contextual details about the selected canvas element. When a photo is selected, show its caption, title and associated details. Clear selection on outside click or Escape. Default details should remain minimal.

**Roaming cursors:** two independently animated decorative pointers labeled Samarth and sleep walking. Use smooth paths and different rhythms/pauses. Never intercept pointer events or disguise the actual visitor's pointer. Avoid prolonged overlap with important navigation and text. Pause offscreen or when the tab is hidden.

**Reactive name hover:** hovering the main Samarth Saluja text reveals a cursor-following clipped texture or imagery inside the lettering. Preserve base readability. Keep the effect fluid and confined to its intended composition. Use an equivalent static or intentional tap interaction on touch.

### 6.2 Zoomable photo canvas

At normal zoom, show the hero composition. Zooming out to the approved wider canvas (including the 50% state) reveals selectable personal photo tiles with captions. Use appropriate zoom controls and reset/fit behavior. Zoom should remain centered around its focal point; pan where useful without hijacking the whole page's scrolling.

Click/tap a tile to draw a colored bounding outline and update the right inspector. The photo details must correspond to the selected tile. On smaller screens provide a usable gallery/details equivalent. Actual photos and captions will be supplied later; use replaceable placeholders. Their media, order, captions and optional normalized canvas positions should come from the CMS.

### 6.3 Floating toolbar and visitor interactions

Follow the final rounded Figma-like bottom toolbar. Use large illustrated/outline icons with tooltips, keyboard focus, clear active states and adequate touch targets. The toolbar should not obscure key content.

- Selection/pointer mode is the default.
- Keep the thumbs-up reaction. Replace the shocked-face reaction with a text block saying **nerd**.
- Reactions should be intentional and visually responsive; follow the approved reaction wall placement and feedback. Do not create fake visitor counts.
- Keep comment and scribble modes separate. Escape exits or cancels the active mode. Ordinary navigation must work when the modes are inactive.

**Comment tool:**
1. Activate Comment.
2. Click a point or drag over an intentionally annotatable section.
3. Show an anchored comment composer and colored selection boundary.
4. Enter the comment, with optional display name and minimal contact information.
5. Validate and submit; show real success/error feedback.
6. Save the comment to the private dashboard, including page, target section, relative position, text, timestamp and moderation status.

Store anchor coordinates relative to stable section IDs, not the current viewport. Preserve anchors across scrolling/resizing; when layouts differ on mobile, associate the comment with the corresponding section rather than placing it incorrectly. Pending comments must be private. Allow only explicitly approved comments to be public if public pins are implemented. Visitors cannot modify other people's submissions. Cancel or exit should restore ordinary clicks and scrolling.

**Scribble tool:** enable deliberate freehand drawing on eligible surfaces using pointer, pen or touch input. Show clear, undo and exit controls. Drawing is temporary/local by default; do not publish or persist random marks. This is not decorative scribbling on the page. No interference with normal scrolling when inactive.

### 6.4 Scroll-driven sequence

Use the approved dedicated typography/visual animation frames immediately below the hero. Actual scroll progress drives reveals, movement, scale, clustering or focus transitions. Do not require hover. Preserve a natural document scroll; a sticky stage may pin briefly if required, then release predictably. Avoid excessive scroll hijacking and jank. Use a readable static fallback for reduced motion. The photos-unfolding and project-focus previews are useful motion references, not a requirement to restore their earlier placements.

### 6.5 About me

A brief personal introduction with a link to the comprehensive About page. Keep content concise, personal and editable.

### 6.6 My homebase

Make the setup photograph a carefully composed personal photo spread. Follow the final section layout, using the actual setup image once supplied. Any annotations should explain a specific part of the setup and be intentionally positioned. Remove random stray lines and scribbles; do not surround a placeholder with arbitrary decorations. Allow the photo and annotations to be edited in the dashboard.

### 6.7 Projects by me

Curate project previews, particularly MissOut and Paradym, with distinctive imagery and matching cutout masks. Each card opens its actual case study. Link to all Works. Support feature selection and order in the dashboard. The section should feel editorial and cohesive, not a generic dense card grid.

### 6.8 Playground preview

Show a curated subset of smaller experimental products, short case studies and explorations, with links to Playground or experiment details. Use the same published records as the full page.

## 7. Works

The professional portfolio section. MissOut and Paradym should be prominent product case studies. Finished graphic design, 3D, motion, filmmaking and Behance projects also belong here.

Follow approved Works layout and category/filter behavior. Cards should be scannable and should link to specific details. Let the owner reorder and feature them.

Support flexible case study blocks: title, subtitle, cover, category, date, role, collaborator credits, problem/context, research, insights, process, iterations, final design, outcome and reflection. Support image galleries, full-width media, video, external demos and official Behance embeds. Hide missing optional sections. Do not fabricate evidence or outcomes.

For Behance, support verified official project embed URLs, responsive framing and a visible View on Behance fallback. If an embed is blocked, display the cover and external link. Accept only approved hosts, not arbitrary iframe HTML/scripts. See [official Behance embedding guidance](https://help.behance.net/hc/en-us/articles/19288565618971-Guide-Sharing-and-Embedding-Behance-Content).

## 8. Playground and writing

The latest instruction overrides the earlier loose FigJam board idea:
- Retain a subtle dotted background.
- Use a structured, organized experiment grid.
- No decorative sticky notes, loose board layout or random scribbles.
- Do not place finished Behance graphic-design projects here; those belong in Works.

Experiments can include thumbnail, title, date, short description, tools, category, demo or source link and optional full detail page. Support small products, quick explorations and short case studies.

Provide published blog/article views with legible typography and content blocks. Keep the writing placement from Final UI, and use the same published post records in the Home writing sidebar. Article links must work directly and have shareable metadata.

## 9. About

Follow final tabbed/selected layout and include personal introduction, skills/tools, work experience, and other approved fields. Use editable content.

Design Experience like LinkedIn: organization logo, role, organization name, tenure/date range, description, and chronological grouping. Combine multiple roles at one organization where applicable. Avoid a generic oversized colorful timeline. If a portrait, organization logo, resume or exact employment date is not supplied, leave an editable placeholder or omit it; don't invent information.

## 10. Contact

Implement a real enquiry form, with name, email, subject/type and message as appropriate to the final UI. Validate required fields, email and maximum lengths both client-side and server-side.

Provide focus, invalid, sending, successful and failure states. Preserve entered text on failure and allow retry. Prevent duplicate submissions. Save to the private database. Only after successful storage show the redesigned thank-you confirmation screen. The owner can read and manage all enquiries from the dashboard. Email notification is optional and must not be required for saving a submission.

## 11. Footer

Use approved oversized Samarth Saluja wordmark and simple actual button-style contact/social links. Illustration direction: an organic, closely grouped row of sunflowers, inspired by the Google footer reference. Stagger heights and keep the composition dense and cohesive. Every flower has yellow petals and a solid black center; no dotted centers. The top may bleed out of the boundary, but the bottom must never be cropped. Use faithful existing/exported vectors, not generic sunflower emoji. Adapt composition to mobile.

## 12. Private content management dashboard

Follow final dashboard designs with a real authenticated application. The public site must render published database content rather than requiring code edits for updates.

| Module | Required functionality |
|---|---|
| Overview | Published/draft content counts, new enquiries, pending comments |
| Works | Create, edit, preview, reorder, feature, publish, unpublish and archive projects; cover, content blocks and official embeds |
| Playground | Manage experiments and optional detail pages, demo links and images |
| Blogs | Rich text/block editor, cover, slug, draft, preview, publish, tags and metadata |
| Canvas photos | Upload images, caption and title, optional coordinates, ordering, visibility |
| Homebase | Replace setup photo and edit associated annotations |
| About | Edit introduction, skills, experience, organizations, dates and resume link |
| Comments | Inspect target page/section and position, author/text/date; approve, reject, resolve, archive or delete |
| Enquiries | Read message and sender details; mark unread/read/replied/archived; optionally open email client |
| Socials/settings | Edit profiles, manually recorded latest-post metadata, site copy and metadata |

Provide empty, loading, error, saving and saved states. Prevent accidental loss of unsaved changes. Confirm destructive operations and prefer archiving published content. Draft previews must be authenticated or use an appropriately restricted mechanism.

## 13. Recommended technology and services

- **Next.js App Router and TypeScript:** application framework and typed development.
- **React:** UI composition.
- **Tailwind CSS and CSS custom properties:** styling and design tokens; avoid off-the-shelf styles that change the approved look.
- **Motion (Framer Motion):** smooth scroll and interaction animations.
- **Supabase:** Postgres database, owner authentication, file storage.
- **Vercel:** preview and production hosting.
- **GitHub:** source control and deployment integration.
- **Zod:** validate public input, content and server requests.
- **TipTap or comparable block editor:** editable case-study and blog content.
- **SVG:** illustration, selection outlines, clipping/masks and light-weight annotation overlays.
- **Playwright:** verify real end-to-end interactions.

Use current compatible stable versions with a committed lockfile. If a repository already exists, inspect it and preserve working infrastructure. Do not needlessly add dependencies or paid services.

## 14. Supabase data model

Create a dedicated Supabase portfolio project. Keep schema changes in version-controlled migrations and generate typed database access.

Suggested records and fields:

| Table | Purpose |
|---|---|
| admin_users | User ID, owner/admin role |
| projects | Slug, title, summary, category, cover, modular content, embed/external URL, status, featured flag, order, timestamps |
| experiments | Slug, summary, cover, tools, demo/source URL, content, publish state |
| posts | Slug, title, excerpt, content blocks, cover, status and publication time |
| media | Storage path, alt text, type, dimensions, metadata |
| canvas_photos | Media reference, title, caption, normalized positions/sizes, order, visibility |
| experiences | Organization, role, logo, dates, description, order |
| skills | Name, category and order |
| comments | Page path, stable section ID, relative target rectangle, text, optional name/email, moderation state, timestamp |
| enquiries | Name, email, subject, message, status, timestamp |
| social_links | Platform, verified profile URL, optional latest-post URL/date, enabled |
| site_settings | Editable global and homepage copy, configuration and metadata |

Use primary keys, unique slugs, foreign keys, publication/order indexes, timestamp fields and constraints. Validate rich-content structures; avoid arbitrary executable HTML. Implement draft/published/archive lifecycle. Publishing should refresh relevant public page data.

### Storage
Create controlled media storage for project images, photos, logos and other assets. Restrict uploads to owner, check file type and size, retain alt text. Keep private drafts private; publish or provide authorized access only when appropriate. Optimize image dimensions and thumbnails.

### Authentication and security
Use Supabase Auth with an owner allowlist and email/password or magic link. Disable open signup. Secure the admin routes and all privileged operations on the server, not only in the visible interface.

Enable Row Level Security for every table. Anonymous reads may access only explicitly public published content; drafts, enquiries, private comments and admin records are not public. All privileged CMS writes require owner authorization. Public enquiry/comment creation uses narrowly scoped validated server endpoints, not blanket public write policies. Rate-limit, use a honeypot, and add CAPTCHA only if necessary. Keep secret/service-role keys strictly server-side. Never commit secrets, expose them in browser bundles, or include real credentials in instructions. Sanitize rich content and restrict embed protocols/hosts. Give owner deletion and moderation controls, and include a concise privacy notice explaining collected information.

[Official Supabase RLS guide](https://supabase.com/docs/guides/database/postgres/row-level-security).

## 15. Social integrations — automatically syncing ON HOLD

Do not block completion on social API access or approval. For launch, implement dashboard-managed Behance, Instagram and Twitter/X links and manually editable latest-post URL/date or New post indicator. Hide unconfigured profiles and indicators. Behance official embedding can be included where available with a fallback.

Future phase: connect official social APIs only after the exact accounts, permissions, credentials, costs and limits are verified. Never fabricate notifications or scrape private accounts. No automatic syncing is needed to finish the initial site.

## 16. Implementation and maintainability

Organize the repository by public routes, admin routes, API endpoints, reusable layout/UI components, hero/canvas/toolbar and animation, content/data, auth, validation, media, Supabase migrations, assets and tests.

Use server rendering for readable published content and metadata; use interactive client components only where needed. Decouple motion and annotation state from CMS logic, keep a single source for shared content and tokens, and avoid duplicate mobile/desktop implementations when a responsive component suffices.

### Local setup
Initialize or inspect the app repository, install the agreed dependencies, configure a development Supabase project, apply versioned migrations, create the authorized owner login, and document the required environment variables in an example configuration without secrets. Actual secrets belong in local ignored configuration and deployment environment settings. Use the appropriate current Supabase SDK key names.

Document how to install dependencies, launch the local development server, run lint/typechecking/tests/build, regenerate database types, manage migrations and add media/content. Verify the target database before applying a migration; never reset production data.

## 17. Vercel deployment

1. Push the repository to GitHub and import it as a Next.js project in Vercel.
2. Configure the Supabase URL and public/publishable client key, server-only secret if needed, and canonical site URL as environment variables. Do not expose privileged keys.
3. Separate development, preview and production environments; preferably use a separate development database for previews.
4. Apply reviewed migrations and configure authorized Supabase authentication callback URLs.
5. Deploy a preview and test the visual comparison, navigation, form submissions, owner login, moderation, publishing and data isolation.
6. Connect the approved domain only when supplied. Verify HTTPS, canonical links, SEO metadata, error pages and redirects.
7. Document content editing, environment setup, deployment and rollback so I can maintain it.
8. Do not purchase additional subscriptions or add unapproved paid features.

[Official Vercel environments guide](https://vercel.com/docs/deployments/environments).

## 18. Responsive design, performance and accessibility

Test approved desktop and mobile designs at 1440, 1280, 1024, 768, 390 and 320px. Adapt side panels and navbar without clipping; use a responsive toolbar and tap-based canvas interaction. Prevent horizontal page overflow from oversized words or illustrations.

Optimize media, reserve image aspect ratios, lazy-load offscreen embeds, avoid unnecessary animation libraries and animate transforms/opacity efficiently. Pause offscreen effects and respect reduced motion. Preserve keyboard navigation, visible focus, semantic heading hierarchy, labels, alt text and color contrast. Provide readable fallbacks for animations and failed embeds.

Implement project/article-specific metadata, social previews, canonical URLs, sitemap, robots rules and useful 404 handling. Keep private admin/draft content out of search indexing.

## 19. Milestones

1. Inspect final Figma frames, export assets and implement shared design system.
2. Build responsive navigation, opening experience, Home hero and zoomable photo canvas.
3. Implement comment and scribble modes, reactions, hover reveal and roaming cursors.
4. Implement the scroll sequence and remaining Home sections.
5. Build Works, project detail, Playground, articles, About, Contact and footer.
6. Set up Supabase schema, storage, authentication, access policies and validation.
7. Implement all CMS modules, content lifecycle, comments and enquiries.
8. Test responsive UI, actual functions, security, animation fallbacks and accessibility.
9. Deliver reviewed Vercel preview and production deployment instructions.

## 20. Acceptance checklist

- [ ] Latest desktop and mobile Figma layouts matched, with no earlier design regressions.
- [ ] Intro reveals the workspace and does not repeatedly block navigation.
- [ ] One navbar, face plus name, proper text tabs and Work with me CTA.
- [ ] Exact Home order: Hero, scroll animation, About me, My homebase, Projects by me, Playground, Footer.
- [ ] Reactive name and independent Samarth/sleep walking cursors.
- [ ] Zoom-out reveals selectable photo tiles and contextual inspector.
- [ ] Thumbs-up and nerd reactions; functional comment and Scribble tools.
- [ ] Comment anchors remain attached to their corresponding sections; no unauthorized read or modification.
- [ ] Scroll animation is driven by scroll, not hover.
- [ ] Homebase is cohesive and free of misplaced decoration.
- [ ] MissOut and Paradym featured; finished Behance projects in Works.
- [ ] Structured, dotted Playground without random notes or scribbles.
- [ ] LinkedIn-style Experience tab.
- [ ] Actual enquiries saved; correct thank-you screen on success.
- [ ] Closely grouped yellow sunflowers, solid black centers, bottom not cropped.
- [ ] Dashboard supports owner editing, drafts, publishing, media and moderation.
- [ ] Anonymous users cannot see drafts, private comments or enquiries.
- [ ] Missing social credentials do not impede deployment.
- [ ] Real test coverage, successful production build, accessible responsive pages.

## 21. Pending inputs — not blockers

I will supply the actual personal setup and canvas photos/captions, project covers and case-study content, genuine role/experience details, writing, profile links, contact preferences, final account email and domain. Make these editable using safe placeholders and avoid inventing information.

**Build the approved website, not a redesign. Prioritize real functionality, maintainable structure, visual fidelity and an owner-editable portfolio. Automatic social sync is deferred.**

