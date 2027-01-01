# Samarth Saluja — Portfolio website copy

> **Projects are not hardcoded.** Every project, experiment and article listed here is seed/suggested copy only. All project content (titles, blurbs, dates, roles, covers, case studies) must come from the dashboard/database, and Samarth will add the real details there.

Mapped to the final Figma page **Portfolio • Final UI** (`44:19`) and Samarth’s implementation handoff. Where the older PRD differs, the handoff wins. Desktop and mobile share the same copy unless noted.

**How to use this file:** Each section names the Figma frame, and each row gives the layer and node ID. Text in the **Copy** column is final and ready to paste, except `{placeholders}`, which pull dynamic content, and `[TODO: …]`, which Samarth must fill or hide. “New” means the handoff needs the text but no matching Figma text layer exists. Hide unfinished optional sections, images and placeholder entries on the public site rather than showing TODOs. Use sentence case for buttons.

## Facts used

Samarth Saluja is 19, a second-year student at BITS Design School and co-founder of MissOut. He is looking for digital product design jobs and also works in graphic design, 3D, motion, video and traditional art. He began designing through nCrypt. The project and recognition details are those confirmed for MissOut, Paradym, Surge, Trance, Morph, SHEETAN, लोग and Chaaya. Public handle on the site: @samvetica (Samarth's choice). GitHub: Samarth1171.

Some Figma mockup text contains details outside those confirmed facts (earlier background, specific responsibilities, skills, email, handle, sample projects). That text is replaced or marked below rather than carried over.

## Open gaps for Samarth

1. **Location:** Mumbai (confirmed by Samarth; use the same on Hero and About).
2. **Experience:** MissOut start date and whether it is current; exact Paradym role and dates; any earlier nCrypt role and its dates; BITS Design School start and expected end dates; any other work to list.
3. **Projects:** dates, unconfirmed roles, collaborators, case-study text, covers, alt text, demo links, source links and official Behance embeds. Confirm which projects go in Works and which in Playground.
4. **Projects shown only in Figma:** Postcards From Places Unknown, Beasts of Burden, Connect Four, SolFlower and Chukla need confirmed descriptions. Keep unpublished until then.
5. **Personal:** portrait, résumé, organisation logos, setup photos and annotations, canvas photos and captions, and optional interests or hobbies.
6. **Writing:** all article titles, dates, excerpts, tags and body text.
7. **Contact and links:** confirm the public contact email (Figma shows an email, but it was not in the confirmed facts), Behance and Instagram URLs, and whether to add a GitHub button.
8. **Skills:** confirm any additional product-design skills (the Figma lists user research, information architecture, UI design, prototyping and interaction design) and TouchDesigner.
9. **Decisions:** comments are private and ephemeral (decided): they vanish from the page on refresh and only reach Samarth's dashboard. Still open: privacy notice data retention; final domain.
10. **Availability:** confirm internship availability if it should be mentioned. The copy below only says he is looking for digital product design work.

---

## 1. Shared navigation

Frame: **01 · Home — full scrolling page** (`44:20`), Application / file tabs.

| Figma layer | Copy |
|---|---|
| Portfolio name (`44:145`) | Samarth Saluja |
| File tabs (`I44:139;6:45`, `I44:140;6:41`, `I44:141;6:41`, `I44:142;6:41`, `I44:143;6:41`) | Home · Works · Playground · About · Contact |
| Work with me (`I44:144;6:20`) | Work with me ↗ → /contact |
| Face illustration alt text (new) | Samarth Saluja |
| Accessibility labels (new) | Main navigation · Open menu · Close menu · Skip to content |

---

## 2. Home — /

### Opening intro

Frame: **00 · Introduction** (`44:1175`); mobile **48:940**.

| Figma layer | Copy |
|---|---|
| Centered name (`44:1176`; mobile `48:941`) | Samarth Saluja (mobile line break: Samarth / Saluja) |
| Enter portfolio (`I44:1177;6:20`) | Have a look |
| Graphic label / lower left (`60:933`) | always experimenting |
| Typographic graphic, Graphic asterisk, Large editorial plus (`60:926`, `60:927`, `60:936`) | Keep decorative artwork: `[ ]`, `*`, `+`. Hide from screen readers. |

### Hero workspace

Frame: **01 / Hero — Workspace (100%)** (`44:21`); mobile **48:981**.

**Chosen hero headline:** Learning through experimenting  
**Chosen hero intro:** Hello, I’m Samarth Saluja.  
**Alternate hero headline:** Making things to figure them out (keep the same intro)

Keep the chosen version: the handoff specifies “Learning through experimenting”. The hero has no age, college or job title.

| Figma layer | Copy |
|---|---|
| Central canvas / Canvas name (`44:82`; mobile `48:1089`) | Home / Canvas |
| Greeting (`44:83`; mobile `48:1094`) | Hello, I’m |
| Name mark lettering | Samarth Saluja (keep approved wordmark) |
| Selection bounds / Selection name (`44:93`) | Name mark |
| Selection measurement / Bounds (`44:95`) | Generated from actual rendered size |
| Discipline (`44:96`; mobile `48:1105`) | Learning through experimenting (mobile: Learning through / experimenting) |
| Primary button (`I44:98;6:20`) | View my work ↗ → /works |
| Secondary button (`I44:99;6:30`) | Say hi ↗ → /contact |
| Sticky note label (`44:101`) | Note to self |
| Sticky note text (`44:102`) | do random / stuff, / make it real. (keep existing three-line text) |
| Roaming cursor name tags (`44:107`, `44:112`) | Samarth · sleep walking |
| Tip comment pin, meta and bubble (`44:114`, `44:117`, `44:118`, `44:119`) | S · Samarth · Tip — Leave a comment on anything here. Try the comment tool below. |
| Zoom hint (`44:133`) | Zoom out to see more photos |
| Mobile zoom hint (`48:1120`) | Tap to see more photos |
| Name hover accessibility (new) | No extra visible text. Keep the accessible name “Samarth Saluja”. |

#### Left panel / Blogs (`44:22`); mobile drawer **48:1696**

| Figma layer | Copy |
|---|---|
| Section title (`44:30`; mobile `48:1716`) | Blogs |
| All blogs arrow (`44:31`) | ↗ — accessible label: View all posts |
| Blog preview / Title (`44:34`, `44:38`, `44:42`) | `{post.title}` |
| Blog preview / Meta (`44:35`) | `{post.date}` · `{post.readingTime}` min read |
| Blog preview / Arrow (`44:36`) | ↗ |
| All posts link (`44:45`) | View all posts ↗ |
| Empty writing state (new) | No posts yet. Check back soon. |
| Elsewhere (`44:25`) | Elsewhere |
| Social buttons (`I44:26;6:30`, `I44:27;6:30`, `I44:28;6:30`) | Behance ↗ · Instagram ↗ · X / Twitter ↗ |
| Optional GitHub button (new) | GitHub ↗ → https://github.com/Samarth1171 |
| Mobile panel buttons (`I48:1090;6:30`, `I48:1092;6:30`) | Blogs · Details |
| Mobile drawer close (`I48:1717;6:30`, `I50:877;6:30`) | Close |

#### Right inspector; mobile drawer **50:857**

The handoff says not to put college or a redundant job title in the hero. The Figma inspector currently shows BITS Design School there, so that entry moves to About and is replaced here. If Samarth prefers to keep the Figma inspector exactly, restore “BITS Design School” / “2nd-year design student”.

| Figma layer | Copy |
|---|---|
| Tabs (`44:52`, `44:54`) | Details · Activity |
| Status label / pill (`44:56`, `44:59`; mobile `50:882`) | Status — Looking for product design work |
| Currently (`44:61`) | Currently |
| College entry (`44:64`, `44:66`, `44:67`; mobile `50:884`, `50:885`) | Hide in the hero; show BITS Design School on About |
| MissOut entry (`44:70`, `44:72`, `44:73`) | M — MissOut / Co-founder |
| Updates (`44:76`) | Updates |
| Feed note (`44:77`) | No new posts right now. |
| Sources (`44:78`) | Behance · Instagram · X |
| Activity tab (new) | `{social.name}` · `{social.date}` — `{social.latestPost}` |
| New-post badge (new) | New post |
| New-post toast (new) | Just posted on `{social.name}`. View post ↗ |
| Toast controls (new) | Dismiss |

Show social updates only when a real latest post is recorded. Hide unconfigured profiles.

#### Zoomed photo canvas

Frame: **01a · Home — zoomed photo board** (`44:485`); mobile **48:1613**.

| Figma layer | Copy |
|---|---|
| Canvas name (`44:540`; mobile `48:1632`) | Home / Photo board (mobile: Photo board) |
| Zoom hint (`44:675`) | Select a photo to read its story · Zoom in to return home |
| Mobile hint (new) | Tap a photo to read its story |
| Selected object (`44:521`) | Selected object |
| Selected name (`44:522`; mobile `48:1660`) | `{photo.title}` |
| Type (`44:523`) | Photo `{photo.index}` |
| Caption label (`44:525`) | Caption |
| Caption (`44:527`, `44:574`, `44:588`; mobile `48:1661`) | `{photo.caption}` |
| Photo tiles 01–06 (`44:572`, `44:586`, `44:600`, `44:614`, `44:628`, `44:642`) | [TODO: photo 01–06, title, caption and alt text] |
| Asset label and image (`44:530`, `44:531`, `44:532`) | Image — use actual photo; show dimensions only from the real image. Remove placeholder text before publishing. |
| Zoom / Hint (`44:535`, `44:536`) | Zoom — Press + to zoom in toward the hero. |
| Empty photo canvas (new) | Photos coming soon. |
| Clear photo selection (new) | Close |

#### Toolbar tooltips

Frame: **01 · Home** (`44:20`), Floating toolbar / V3 (`44:120`). Also use these as accessible labels.

| Figma layer | Visible label | Tooltip |
|---|---|---|
| Toolbar / Pointer (`44:122`) | Icon only | Select |
| Toolbar / Pan (`44:123`) | Icon only | Pan the canvas |
| Toolbar / Comment (`44:124`, `I44:124;39:76`) | Comment | Comment — click or drag over an area to leave a note |
| Toolbar / Scribble (`44:125`, `I44:125;39:91`) | Scribble | Scribble — draw something. Only you can see it. |
| Toolbar / Like (`44:127`) | 👍 | Leave a 👍 |
| Toolbar / Nerd (`44:128`, `I44:128;58:1092`) | nerd | Leave a “nerd” |
| Toolbar / Zoom out (`44:130`) | Icon only | Zoom out |
| Toolbar tool / zoom level (`I44:131;6:55`, `I44:673;6:55`) | `{zoom}`% | Reset to 100% |
| Toolbar / Zoom in (`44:132`) | Icon only | Zoom in |

| Reaction state | Copy |
|---|---|
| Nerd reaction / example placed sticker (`61:945`) | Remove the example sticker from the public site; show only real visitor reactions. |
| Reaction placement hint (new) | Tap anywhere here to leave your reaction. Press Esc to cancel. |
| 👍 saved (new) | 👍 left. Thanks! |
| nerd saved (new) | nerd, noted. |
| Reaction already left (new) | You’ve already left a reaction on this page. |
| Reaction error (new) | Couldn’t save that reaction. Try again. |
| Reaction wall accessible label (new) | Visitor reactions |

#### Comment and Scribble modes

Frames: **01b · Home — comment mode** (`44:726`) and **01c · Home — scribble mode** (`44:908`). See section 10 for submission and moderation messages.

| Figma layer | Copy |
|---|---|
| Zoom hint (`44:838`) | Click or drag over an area to pin a comment |
| New comment anchor / Pin (`44:845`) | Generated comment number |
| Comment composer / Title (`44:847`) | Leave a comment |
| Close composer (`44:849`) | × — accessible label: Close comment |
| Context (`44:850`) | Pinned to `{section.name}`. |
| Comment input label and placeholder (`44:852`) | Label: Your comment — placeholder: What’s on your mind? |
| Display name (new, required by handoff) | Your name (optional) — placeholder: What should I call you? |
| Contact (new, required by handoff) | Email (optional) — placeholder: you@example.com — help: Only if you’d like a reply. |
| Cancel / Post (`I44:854;6:30`, `I44:855;6:28`) | Cancel · Post comment |
| Scribble help (`44:1023`) | Draw on the canvas. Your scribbles stay on this screen. |
| Pen label (`44:1025`) | Pen |
| Stroke width (`44:1031`) | `{strokeWidth}` px ▾ — accessible label: Pen size |
| Undo / Clear / Done (`I44:1033;6:30`, `I44:1034;6:30`, `I44:1035;6:20`) | Undo · Clear · Done |
| Unsupported area (new) | Try a different area of the page. |
| Mobile scribble hint (new) | Draw here. Tap Done when you’re finished. |

### Scroll animation

Frames: **01 · Home** (`44:20`) and **01d · Home — scroll animation viewport** (`44:1089`). Keep the approved words so the animation still fits.

| Figma layer | Copy |
|---|---|
| Intro (`44:148`) | The way I work. |
| Process words (`44:149`, `44:150`, `44:151`, `44:152`) | Make. · Test. · Break. · Repeat. |
| Selection / active word (`44:158`, `44:1123`, `44:1144`, `44:1165`) | Text / Make · Text / Test · Text / Break · Text / Repeat |
| Step (`44:166`, `44:1131`, `44:1152`, `44:1173`) | `{step}` of 4 |
| Scroll instruction (`44:167`) | Keep scrolling  ↓ |
| Initial instruction (`44:1111`) | Scroll down ↓ |
| Mobile hint (`48:1165`) | Scroll to see what’s next ↓ |
| Final instruction (`44:1174`) | On to a bit about me ↓ |
| Reduced-motion accessible text (new) | The way I work: make, test, break, repeat. |

### About me

Frame: **01 · Home** (`44:20`) → 02 / About me.

| Figma layer | Copy |
|---|---|
| Headline (`44:170`; mobile `48:1167`) | A bit about me. |
| Personal intro (`56:984`) | It started at nCrypt. |
| Short about paragraph (`56:985`; mobile `48:1168`) | I’m Samarth, a second-year student at BITS Design School and co-founder of MissOut. I design digital products, and I also spend a lot of time on graphic design, 3D, motion and video. Occasionally I put the screens away and paint. |
| More about me (`I44:177;6:30`) | More about me ↗ → /about |

### My homebase

Frame: **01 · Home** (`44:20`) → 03 / My homebase — photo spread.

| Figma layer | Copy |
|---|---|
| My homebase heading (`60:943`; mobile `58:1013`) | My / homebase. (mobile: My homebase.) |
| A little note (`60:944`; mobile `58:1014`) | A corner to work, play, / and make things. (mobile: Where I work, play and make things.) |
| Setup photo slot (`60:947`; mobile `58:1016`) | [TODO: setup photo and alt text] |
| Main photo caption (`60:948`; mobile `64:927`) | 01   /   `{homebase.caption}` — [TODO: main setup caption] |
| Detail photo slot (`60:952`) | [TODO: optional detail crop] |
| Detail photo label (`60:953`) | 02   /   `{homebase.detailCaption}` — [TODO: detail caption] |
| Photo annotations (new; no annotation layers in final Home) | Annotation 1: [TODO: label and one-line note] · Annotation 2: [TODO: label and one-line note] · Annotation 3: [TODO: label and one-line note] |
| Public empty state (new, if section is kept) | Photos of my setup are coming soon. |

Add annotations only after the actual photo arrives, and keep each to one short line.

### Projects by me

Frame: **01 · Home** (`44:20`) → 04 / Projects by me.

| Figma layer | Copy |
|---|---|
| Heading (`44:206`) | Projects by me. |
| All work (`44:207`) | View all work ↗ |
| Sticky chapter index / Rail heading (`44:210`) | Selected frames |
| Index and name (`44:212`, `44:215`, `44:216`) | `{project.index}` · `{project.title}` |
| Window title bar / Tab (`44:224`, `44:243`) | MissOut · Paradym — `{project.title}` (replaces the `.fig` suffix with the project name) |
| Frame index (`44:225`, `44:244`) | `{project.index}` / `{featured.count}` |
| Project image placeholder (`44:229`, `44:248`) | [TODO: MissOut cover] · [TODO: Paradym cover] |
| Graphic label (`56:1025`, `56:1036`) | Product · AI research |
| MissOut role (`44:231`; mobile `48:1182`) | Co-founder |
| MissOut description (`44:232`) | Students find college fest events and register in Stage. Organisers run them in Backstage. |
| Paradym role (`44:250`; mobile `48:1189`) | Contributor |
| Paradym description (`44:251`) | An AI research tool I contributed to. |
| Open project (`I44:233;6:30`) | View case study ↗ |
| Selected label (`44:239`) | Selected / `{project.title}` |
| Frame label (`44:253`) | Frame `{project.index}` / `{project.title}` |
| Empty state (new) | More projects are on their way. |

### Playground preview

Frame: **01 · Home** (`44:20`) → 05 / Playground preview.

| Figma layer | Copy |
|---|---|
| Heading (`44:256`) | Things I’m playing with. |
| All playground (`44:257`) | Explore playground ↗ |
| Connect Four (`59:963`, `59:964`) | Connect Four — [TODO: confirm short description] |
| SolFlower (`59:981`, `59:982`) | SolFlower — [TODO: confirm short description] |
| Chukla (`59:994`, `59:995`) | Chukla — [TODO: confirm short description] |
| Empty state (new) | New experiments will land here. |

### Footer

Frame: **01 · Home** (`44:20`) → Footer / Oversized name. Shared across public pages.

| Figma layer | Copy |
|---|---|
| Floating footer tags (`56:1050`, `56:1052`) | make things. · stay curious. |
| Contact heading (`44:425`; mobile `48:1195`) | Let’s work together. |
| Contact context (`44:426`) | I’m looking for digital product design work. |
| Email (`44:428`; mobile `48:1198`) | [TODO: confirm public email] — until confirmed, show a **Say hi ↗** button to /contact |
| Social buttons | Behance ↗ · Instagram ↗ · X / Twitter ↗ · optional GitHub ↗ |
| Navigation title (`44:429`) | Navigation |
| Navigation links | Home · Works · Playground · About · Contact |
| Oversized wordmark | Samarth Saluja |
| Copyright (`44:441`) | © `{year}` Samarth Saluja |
| Back to top (`44:442`) | Back to top ↑ |
| Privacy link (new, if a separate notice exists) | Privacy |
| Sunflower illustration alt text (new) | Leave empty; decorative. |

---

## 3. Project blurbs

| Project | Short blurb | Category | Role |
|---|---|---|---|
| MissOut | An app that helps students discover and register for college fest events through Stage, while organisers run events in Backstage. | Digital product | Co-founder |
| Paradym | An AI research tool I contributed to. | Digital product · Research | Contributor — [TODO: exact role] |
| Surge | An EV charging network app I co-designed with Arnav Verma. It won 1st place at NSUT IEEE Figma Finesse in 2024. | Digital product | Co-designer |
| Trance | A conceptual polaroid camera and printer, modelled in Blender and featured on Yanko Design. | 3D design | [TODO: role] |
| Morph | A modular game console concept in Blender. Tokens switch its visual style between 8-bit, 16-bit and dot matrix. | 3D design | [TODO: role] |
| SHEETAN | Matka kulfi packaging with halftone and risograph effects made in Illustrator and Photoshop, shown in Blender mockups. | Packaging design | [TODO: role] |
| लोग | Typography meets acrylic paint, mixing English and Hindi letters to portray the people and cultures of major Indian cities. | Graphic design · Art | [TODO: role] |
| Chaaya | An interactive 3D website with seven rooms based on zine settings, exploring how a place’s unwritten rules shape people. | Interactive 3D | [TODO: role] |

The competition name above is kept because it is the official name of an award, not an affiliation.
---

## 4. Works — /works

Frame: **02 · Works — project library** (`45:181`); mobile **48:1236**. Feature MissOut and Paradym first. All eight projects in section 3 can appear here; finished graphic design and Behance projects belong in Works, not Playground.

| Figma layer | Copy |
|---|---|
| Left panel / Projects (`45:247`) | Projects |
| Filter heading (`45:249`) | Filter |
| Left panel filters (`I45:250;6:52`, `I45:252;6:48`, `I45:254;6:48`) | All projects · Digital product · Research |
| Project index (`45:257`; `I45:258;6:52`, `I45:260;6:48`) | Project index — `{project.title}` |
| Page heading (`45:273`) | Works |
| Description (`45:274`; mobile `48:1290`) | Digital products, and other things I’ve finished along the way. (mobile: Digital products and other finished work.) |
| Project search (`45:276`) | Search projects |
| Category filters (`45:278`, `45:280`, `45:282`) | All · Digital product · Research |
| Additional filters (new, optional) | Graphic design · 3D design · Interactive |
| Project card image caption (`45:287`, `45:296`) | Hide caption on public cards, or use `{project.coverCaption}` |
| Project card title, role, summary (`45:288`, `45:289`, `45:290`, `45:297`, `45:298`, `45:299`) | `{project.title}` · `{project.role}` · `{project.summary}` — see section 3 |
| Project card open arrow | ↗ — accessible label: View `{project.title}` |
| Other work heading (`57:984`) | More design work |
| Archive description (`57:985`) | Graphics, packaging, 3D and other work. |
| Other work cards (`45:668`, `45:670`) | `{project.title}` — `{project.category}` |
| Postcards From Places Unknown (`45:662`, `45:663`) | [TODO: confirm project, description, category and cover] |
| Beasts of Burden (`45:690`, `45:691`) | [TODO: confirm project, description, category and cover] |
| Inspector heading (`45:262`) | Project details |
| Selected title (`45:264`) | `{project.title}` |
| Inspector properties (`45:265`, `45:267`, `45:269`) | Role · Category · Summary |
| Inspector values (`45:266`, `45:268`, `45:270`) | `{project.role}` · `{project.category}` · `{project.summary}` |
| Open case study / inspector (`I45:271;6:20`) | Open case study ↗ |
| No selection (new) | Select a project to see its details. |
| No search results (new) | No projects match that. Try another search or clear the filters. |
| Clear filters (new) | Clear filters |
| Empty category (new) | Nothing in this category yet. |
| Loading / error (new) | Loading projects… · Couldn’t load the projects. Try again. |

### Project template — /works/[slug]

Frames: **02 · Case study — MissOut** (`45:309`), **02 · Case study — Paradym** (`45:431`); mobile **50:897**, **50:975**.

| Figma layer | Copy |
|---|---|
| Left panel heading (`45:375`) | Case study |
| Back to works (`I45:377;6:48`; mobile `I50:950;6:30`) | ← Back to works (mobile: ← Works) |
| Project name (`45:380`) and title (`45:400`) | `{project.title}` |
| Left panel section links (`I45:381;6:52`, `I45:383;6:48`, `I45:385;6:48`, `I45:387;6:48`) | Overview · Context & research · Design process · Outcome |
| Breadcrumb (`45:399`, `45:521`) | Works / `{project.title}` |
| Intro (`45:401`, `45:523`; mobile `50:953`, `50:1031`) | `{project.summary}` — see section 3 |
| Project cover caption (`45:405`, `45:527`) | [TODO: cover image and caption] |
| Overview (`45:411`, `45:412`) | Overview — `{project.overview}` |
| MissOut overview (`45:412`) | MissOut is a platform I co-founded for college fest events. Students use Stage to discover events and register, and organisers use Backstage to run them. |
| Paradym overview (`45:534`; mobile `50:965`) | Paradym is an AI research tool. I contributed to the project. [TODO: what Samarth contributed] |
| Project snapshot (`45:414`, `45:415`) | Project snapshot — `{project.role}` · `{project.category}` |
| Asset note (`45:416`) | [TODO: timeline and credits] |
| Context & research (`45:418`; mobile Research & process `50:967`) | Context & research (mobile: Research & process) — [TODO: project context and research] |
| Research visual caption (`45:422`; mobile `50:971`) | `{media.caption}` |
| Design process | Design process — [TODO: process and iterations] |
| Design visual caption (`45:426`) | `{media.caption}` |
| Additional optional block headings (new) | The problem · Insights · Iterations · Final design · Reflection |
| Outcome (`45:427`, `45:428`; mobile `50:973`) | Outcome — [TODO: outcome]; see confirmed outcomes below |
| Back to works / footer (`I45:429;6:30`) | ← All works |
| Inspector heading (`45:389`) | Details |
| Inspector properties (`45:391`, `45:393`, `45:395`) | Project · Role · Discipline |
| Optional inspector properties (new) | Date · Collaborators · Tools |
| Inspector values (`45:392`, `45:394`, `45:396`, `45:518`) | `{project.title}` · `{project.role}` · `{project.category}` |
| Case study context (`45:397`) | Remove unless Samarth confirms the project is still in progress. If confirmed: I’m still working on this one. |
| External links (new) | View live project ↗ · View source ↗ |
| Next / previous project (new) | Previous project · Next project — `{project.title}` |
| Gallery controls (new) | Open image · Close image · Previous image · Next image |
| Video controls (new) | Play video · Pause video · Couldn’t load this video. |

Confirmed outcomes and project details:
- **MissOut:** Role: Co-founder. Context, process and outcome: [TODO: MissOut case study].
- **Paradym:** Role: Contributor — [TODO: exact contribution]. Discipline: AI research.
- **Surge:** Co-designed with Arnav Verma. Outcome: 1st place, 2024 NSUT IEEE Figma Finesse UI competition.
- **Trance:** Tools: Blender. Outcome: Featured on Yanko Design. [TODO: Yanko Design link]
- **Morph:** Tools: Blender.
- **SHEETAN:** Tools: Illustrator, Photoshop, Blender. Optional separate recognition note, not necessarily tied to this project: My packaging work was featured in Behance’s Graphic Design Gallery in 2025. [TODO: confirm whether SHEETAN was the featured packaging]
- **Chaaya:** Built with React, Three.js and GSAP.
- For every project, fill [TODO: date, collaborators, context, process, final design and reflection] or hide the empty section.

### Behance embed template

Frame: **02 · Embedded project — Postcards From Places Unknown** (`45:704`); mobile **50:1202**. This belongs under Works.

| Figma layer | Copy |
|---|---|
| Panel heading (`45:770`) | Project contents |
| Back link (`I45:772;6:48`) | ← Back to works |
| Content links (`I45:775;6:52`, `I45:777;6:48`) | Overview · Embedded project |
| Breadcrumb (`45:789`) | Works / `{project.title}` |
| Title and description (`45:790`, `45:791`; mobile `50:1258`) | `{project.title}` — `{project.summary}` |
| Embed toolbar label (`45:795`) | From Behance |
| External control (`45:796`; mobile `I50:1267;6:30`) | View on Behance ↗ |
| Embed viewport (`45:800`, `45:801`, `45:802`; mobile `50:1265`, `50:1266`) | Loading: Loading project from Behance… — remove design-time instructions |
| Embed fallback (new) | Show cover and: This project couldn’t load here. You can still see it on Behance. |
| Inspector (`45:779`, `45:781`, `45:783`, `45:785`) | Project details — Project: `{project.title}` · Medium: `{project.medium}` · Source: Behance |
| Open on Behance (`I45:787;6:30`) | View on Behance ↗ |
| Embed accessible title (new) | `{project.title}` on Behance |

---

## 5. Playground — /playground

Frame: **03 · Playground — creative archive** (`45:553`); mobile **48:1311**.

| Figma layer | Copy |
|---|---|
| Left panel / View title (`45:621`) | Browse |
| Browse rows (`I45:622;6:52`, `I45:624;6:48`, `I45:626;6:48`) | Everything · Experiments · Writing (the first view was labelled “Board”; the latest design is a structured grid) |
| Categories (`45:629`; `I45:630;6:48`, `I45:632;6:48`, `I45:634;6:48`) | Categories — Small products · Prototypes · Mini case studies |
| Page heading (`45:619`, `45:651`) | Playground |
| Description (`45:652`; mobile `48:1365`) | Small products, prototypes and ideas I’m trying out. (mobile: Small products, prototypes and ideas.) |
| Section titles and filters (`59:928`, `59:933`, `45:656`) | Experiments · Writing |
| Experiment cards (`57:1470`, `57:1471`, `57:1488`, `57:1489`, `57:1501`, `57:1502`) | `{experiment.title}` — `{experiment.summary}` |
| Connect Four, SolFlower, Chukla | [TODO: confirm each experiment’s description, category, date and images] |
| More experiments (`59:930`, `59:931`) | More experiments — I’m always trying something new. |
| Inspector heading (`45:640`) | Details |
| Inspector selected and fields (`45:642`, `45:643`, `45:644`, `45:645`, `45:646`, `45:647`, `45:648`) | `{experiment.title}` — Discipline: `{experiment.category}` · Project: `{experiment.summary}` · Format: `{experiment.format}` |
| Board inspector hint (`57:1519`) | Select an experiment to view its details. |
| Empty experiments / category (new) | No experiments here yet. |
| Card link (new, only if detail page exists) | Read more ↗ |

### Experiment template — /playground/[slug]

No dedicated experiment detail frame exists on the final page. These are new labels; reuse the case-study layout.

| Layer | Copy |
|---|---|
| Left panel / Back | Experiment — ← Back to playground |
| Breadcrumb | Playground / `{experiment.title}` |
| Title and intro | `{experiment.title}` — `{experiment.summary}` |
| Inspector fields | Category: `{experiment.category}` · Date: `{experiment.date}` · Tools: `{experiment.tools}` |
| Body headings | What I tried · How it went — [TODO: experiment body] |
| Demo button | Try the demo ↗ |
| Source button | View source ↗ |
| Demo loading / error | Loading demo… · Couldn’t load the demo. Try opening it in a new tab. |
| Open demo externally | Open demo ↗ |
| Next experiment | Next experiment — `{experiment.title}` |

### Writing view

Frame: **03 · Playground — Writing** (`45:803`); mobile **50:1055**.

| Figma layer | Copy |
|---|---|
| Left panel heading (`45:869`) | Writing |
| Back to everything (`I45:871;6:48`) | ← Everything |
| Recent posts (`45:874`, `I45:875;6:52`) | Recent posts — `{post.title}` |
| Title (`45:885`) | Writing |
| Description (`45:886`; mobile `50:1109`) | Notes on things I’ve made and what I’m learning. (mobile: Notes on design and what I’m learning.) |
| Filters (`45:888`, `45:890`) | Everything · `{post.tags}` |
| Post cover (`45:895`; mobile `50:1118`) | Use actual cover; hide caption unless `{post.coverCaption}` exists |
| Post title, meta, excerpt (`45:896`, `45:897`, `45:898`) | `{post.title}` — `{post.date}` · `{post.readingTime}` min read — `{post.excerpt}` |
| Read (`45:899`) | Read article ↗ |
| Inspector heading (`45:881`) | Post details |
| Inspector note (`45:884`) | Select a post to see its details. |
| Empty writing / empty tag (new) | I haven’t published any posts yet. Check back soon. · No posts with this tag yet. |

---

## 6. Blog article template — /blog/[slug]

Frame: **03 · Writing — article** (`45:918`); mobile **50:1137**. All articles are [TODO: titles, publication dates, excerpts, tags, covers and body text].

| Figma layer | Copy |
|---|---|
| Left panel heading (`45:984`) | Writing |
| All posts (`I45:986;6:48`, `I45:1012;6:30`) | ← All posts |
| Post list (`I45:991;6:48`, `I45:993;6:48`) | `{post.title}` |
| Breadcrumb (`45:1003`) | Playground / Writing |
| Article title (`45:1004`) | `{post.title}` |
| Article meta (`45:1005`; mobile `50:1193`) | Samarth Saluja · `{post.date}` · `{post.readingTime}` min read |
| Article cover (`45:1009`) | `{post.cover}` — hide if absent |
| Article intro (`45:1010`) | `{post.excerpt}` |
| Body (`45:1011`; mobile `50:1199`) | `{post.content}` |
| Inspector heading and properties (`45:995`, `45:997`, `45:999`, `45:1001`) | Article — Author: Samarth Saluja · Published: `{post.date}` · Reading time: `{post.readingTime}` min |
| Tags (new) | Tags — `{post.tags}` |
| Share controls (new) | Copy link · Link copied · Couldn’t copy the link. |
| End of article (new) | Got a thought on this? Send me a note ↗ → /contact |
| Previous / next (new) | Previous article · Next article |
| Authenticated draft banner (new) | Draft preview — only you can see this page. |

---

## 7. About — /about

Frame: **04 · About — profile & experience** (`46:453`); mobile **48:1400**.

**Chosen about intro:** Hi, I’m Samarth. I’m a second-year student at BITS Design School and co-founder of MissOut.

**Alternate about intro:** Hey, I’m Samarth, 19. I study design at BITS Design School and co-founded MissOut.

| Figma layer | Copy |
|---|---|
| Left panel heading (`46:519`) | About |
| Left panel tabs (`I46:521;6:52`, `I46:523;6:48`, `I46:525;6:48`, `I46:527;6:48`) | Overview · Experience · Skills & tools · Education |
| Documents (`46:530`) | Documents |
| Resume (`I46:531;6:28`; mobile `I48:1477;6:28`) | Download résumé ↗ — [TODO: résumé file]; hide button until uploaded |
| Overview heading (`46:552`; mobile `48:1453`) | A little about me. |
| Intro (`46:553`; mobile `48:1458`) | Hi, I’m Samarth. I’m a second-year student at BITS Design School and co-founder of MissOut. |
| Personal note (`46:554`; mobile `48:1459`) | I began designing through nCrypt, my school’s tech club. These days I design digital products, and I still make graphics, 3D, motion and videos. When I’m away from the screen, you’ll sometimes find me painting with acrylic or watercolour. |
| Approach (`46:555`) | I learn by trying things out. Sometimes that’s a product; sometimes it’s a camera that only exists in Blender. |
| Portrait caption (`46:559`; mobile `48:1457`) | [TODO: portrait and optional caption] — hide caption if none |
| Optional personal selection (new, inspired by co-founder’s About section) | After hours — [TODO: two or three interests, if Samarth wants this section] |

### Experience (`46:566` / section `46:567`)

List newest to oldest once dates are confirmed. Combine multiple roles at the same organisation. Use organisation initials until logos are supplied.

| Figma layer | Copy |
|---|---|
| Heading (`46:567`) | Experience |
| MissOut initials (`46:570`) | M |
| MissOut position (`46:571`) | Co-founder |
| MissOut organisation (`46:572`) | MissOut |
| MissOut tenure (`46:574`; mobile `64:931`) | [TODO: start month/year] – [TODO: end date or Present] |
| MissOut description (`46:573`; mobile `64:932`) | Co-founded a platform where students discover and register for college fest events in Stage, and organisers run events in Backstage. |
| nCrypt initials (`46:577`) | nC |
| nCrypt position (`46:578`) | President |
| nCrypt organisation (`46:579`) | nCrypt · School tech club |
| nCrypt tenure (`46:581`; mobile `64:936`) | 2024 – 2025 |
| nCrypt description (`46:580`; mobile `64:937`) | This is the club where I began designing, and I served as its president in 2024–25. |
| Optional earlier nCrypt role under the same organisation (new) | [TODO: earlier role and dates, if Samarth wants to add one] |
| Optional Paradym entry (new) | Position: [TODO: exact role] · Organisation: Paradym · Tenure: [TODO: dates] · Description: Contributed to an AI research tool. |
| Any other experience (new) | [TODO: other roles, or leave out] |

### Skills & tools

| Figma layer | Copy |
|---|---|
| Heading (`46:584`) | Skills & tools |
| Digital product group (`46:585`) | Digital product |
| Digital product chips (`46:587`, `46:589`, `46:591`, `46:593`, `46:595`) | Digital product design · Hand sketching — additional chips: [TODO: confirm user research, information architecture, UI design, prototyping and interaction design]; hide unconfirmed chips |
| Other creative work (`46:596`) | Other creative work |
| Other creative chips (`46:598`, `46:600`, `46:602`, `46:604`) | Graphic design · 3D design · Motion design · Video editing · Acrylic & watercolour · Typography |
| Tools I use (`46:605`) | Tools I use |
| Tool chips (`46:607`, `46:609`, `46:611`, `46:613`) | Figma · Illustrator · Blender · Photoshop |
| TouchDesigner (`46:615`) | Remove unless [TODO: confirm TouchDesigner] |
| Process note (new, optional) | When I design products, I start with hand sketches before moving into 3D modelling and rendering. |
| Mobile skills (`48:1470`, `48:1471`, `48:1472`, `48:1473`) | Digital product design · Hand sketching / Graphic, 3D & motion design · Video editing / Acrylic & watercolour / Figma · Illustrator · Blender · Photoshop |

### Education and recognition

| Figma layer | Copy |
|---|---|
| Education heading (`46:618`) | Education |
| Institution (`46:619`; mobile `48:1476`) | BITS Design School (mobile: BITS Design School · Second year) |
| Detail (`46:620`) | Second-year design student. |
| Education dates (new) | [TODO: BITS Design School start and expected end dates] — hide until supplied |
| Recognition (`46:621`) | Recognition |
| Recognition detail (`46:622`) | 1st place, 2024 NSUT IEEE Figma Finesse UI competition, with Surge, co-designed with Arnav Verma.<br>Packaging work featured in Behance’s Graphic Design Gallery, 2025.<br>Trance featured on Yanko Design. |

### Profile inspector

| Figma layer | Copy |
|---|---|
| Inspector heading (`46:533`) | Profile |
| Name (`46:537`) | Samarth Saluja |
| Handle (`46:538`) | @samvetica |
| Currently (`46:540`, `46:541`) | Currently — Second year, BITS Design School |
| Role (`46:542`, `46:543`) | Role — Co-founder, MissOut |
| Focus (`46:544`, `46:545`) | Focus — Digital product design |
| Location (new) | Location — Mumbai |
| Availability (`46:546`, `46:547`) | Availability — Looking for product design work |
| Work with me (`I46:548;6:20`) | Work with me ↗ |

---

## 8. Contact — /contact

Frames: **05 · Contact — form** (`46:627`), **05a · Contact — validation** (`46:738`), **05b · Contact — filled example** (`46:851`), **05c · Contact — confirmation** (`46:962`); mobile **48:1479**, **48:1554**.

| Figma layer | Copy |
|---|---|
| Left panel / Send a message (`I46:695;6:52`) | Send a message |
| Elsewhere and social links (`46:698`, `I46:699;6:30`, `I46:701;6:30`, `I46:703;6:30`) | Elsewhere — Behance ↗ · Instagram ↗ · X / Twitter ↗ |
| Title (`46:714`) | Let’s work together. |
| Intro (`46:715`; mobile `48:1533`) | Hiring a product designer, have a project, or just want to say hi? I’d like to hear from you. (mobile: Hiring, collaborating, or just saying hi? Send me a message.) |
| Form heading (`46:717`) | Send a message |
| Name label and placeholder (`46:718`, `46:720`) | Your name — Your name |
| Email label and placeholder (`46:721`, `46:723`) | Email — you@example.com |
| Topic label (`46:724`) | What’s this about? |
| Topic options (`46:726`, `46:728`, `46:730`) | Job / internship · Collaboration · Something else |
| Message label and placeholder (`46:731`, `46:733`; mobile `48:1549`) | Message — Tell me what you have in mind… (mobile: Write a message…) |
| Form privacy (`46:734`; mobile `48:1550`) | I’ll only use your email to reply. See privacy note. |
| Send message (`I46:735;6:20`) | Send message ↗ |
| Sending state (new) | Sending… |
| Alternative contact (`46:737`) | Prefer email? [TODO: confirm public email] — hide until confirmed |
| Filled example (`46:851`) | Design sample only. Do not prefill any visitor data. |
| Inspector heading (`46:705`) | Availability |
| Availability status (`46:708`) | ●  Looking for product design work |
| Working on (`46:709`, `46:710`) | Currently — Co-founder, MissOut |
| Inspector email (`46:711`, `46:712`) | Email — [TODO: confirm public email] — hide until confirmed |
| Direct contact (`46:713`) | You can also find me through the links on the left. |

| Validation / status | Copy |
|---|---|
| Name missing (new) | Add your name before sending. |
| Email missing (new) | Add your email so I can reply. |
| Email invalid (`46:835`) | Enter a valid email address. |
| Topic missing (new) | Choose what this is about. |
| Message missing (`46:846`) | Write a message before sending. |
| Too long (new) | Keep this under `{max}` characters. |
| Summary validation (new) | Check the highlighted fields and try again. |
| Send failure (new) | Your message didn’t send. Everything you wrote is still here, so you can try again. |
| Retry (new) | Try again |
| Rate limit (new) | That’s a few messages in a short time. Wait a moment and try again. |
| Offline (new) | You seem to be offline. Your message is still here; try again when you’re connected. |

### Confirmation — only after the enquiry is saved

| Figma layer | Copy |
|---|---|
| Message marker (`58:985`) | message received |
| Stamp (`58:989`) | received |
| Confirmation (`58:994`) | Thanks for reaching out! |
| Reply message (`58:995`) | Got your message. I’ll get back to you by email. |
| Back to contact (`I46:1056;6:30`) | Send another message |
| Back to Home (`58:997`) | Back to Home ↗ |

---

## 9. 404 and general errors

No dedicated Figma frames for these states.

| State | Copy |
|---|---|
| 404 heading | This page isn’t in the file. |
| 404 body | The link may be old, or the page may have moved. |
| 404 buttons | Back to Home ↗ · View my work ↗ |
| Generic error heading | Something went wrong. |
| Generic error body | This page didn’t load properly. Try again in a moment. |
| Generic error buttons | Try again · Back to Home ↗ |
| Generic loading | Loading… |
| Image failed to load | Image unavailable. |
| External link accessible suffix | (opens in a new tab) |

---

## 10. Comments, enquiries and privacy — public messages

Comments are private and temporary: a visitor's pin shows only until they refresh, then it's gone from the page and saved only to Samarth's dashboard. No approval step.

| State | Copy |
|---|---|
| Composer note (`44:853`) | Only I'll see this. It disappears from the page when you refresh. |
| Comment submitting (new) | Posting… |
| Comment success (new, pin state) | Sent to Samarth ✓ |
| Comment missing (new) | Write a comment before posting. |
| Comment too long (new) | Keep your comment under `{max}` characters. |
| Comment email invalid (new) | Enter a valid email address, or leave it blank. |
| Comment failure (new) | Your comment didn’t send. It’s still here, so you can try again. |
| Comment rate limit (new) | You’ve posted a few comments recently. Wait a moment and try again. |
| Discard comment (new, optional) | Discard your comment? — Keep writing · Discard |
| Resolved comment (new) | Resolved |
| Enquiry privacy (`46:734`) | I’ll only use your email to reply. See privacy note. |
| Enquiry success (`58:994`, `58:995`) | Thanks for reaching out! Got your message. I’ll get back to you by email. |
| Privacy note heading (new) | Privacy |
| Privacy note body (new) | When you send an enquiry, I save your name, email, topic and message so I can reply. When you leave a comment, I save the comment, where you placed it on the site, when you sent it, and any name or email you choose to add. Enquiries and email addresses are private to me. Comments are private to me and disappear from the page when you refresh. Scribbles are not saved or published. Reactions are counted without asking for your details. |
| Privacy retention and deletion (new) | [TODO: how long submissions are kept and how visitors can request deletion] |
| Privacy close (new) | Close |

The engineer should check the privacy wording against what the site actually stores, especially reaction data.

---
## 11. Dashboard — secret slug (set in Vercel env, never in code)

Dashboard copy is written to Samarth. Remove all sample visitors, sample enquiries and design-review notes before launch. Keep historical frame names unchanged in Figma; these are only the words shown on the site.

### Shared dashboard and Overview

Frame: **06 · Admin — Overview** (`47:644`).

| Figma layer | Copy |
|---|---|
| Header (`47:648`, `47:649`, `I47:650;6:30`, `47:653`) | Samarth / Dashboard · Private workspace · View site ↗ · Samarth |
| Sidebar heading (`47:656`) | Content management |
| Sidebar navigation (`I47:657;6:52`, `I47:659;6:48`, `I47:661;6:48`, `I47:663;6:48`, `I47:665;6:48`, `I47:667;6:48`, `I47:669;6:48`) | Overview · Projects · Playground · Writing · Comments · Enquiries · Social activity |
| Additional sidebar items (new, required by handoff) | Canvas photos · Homebase · About · Settings |
| Access and sign out (`47:672`, `I47:673;6:30`) | Owner access only · Sign out |
| Title and description (`47:676`, `47:677`) | Overview — Here’s what’s happening on your portfolio. |
| Primary action (`I47:678;6:20`) | New project + |
| Overview counts (new) | Published · Drafts · New enquiries · New comments |
| Shortcut headings and descriptions (`47:681`–`47:694`) | Projects — Add or edit case studies · Playground — Manage experiments · Writing — Create and publish posts · Messages — Review comments and enquiries |
| Recent content (`47:697`) | Recent content |
| Content item and type (`47:699`, `47:700`) | `{item.title}` — `{item.category}` |
| Status (`47:702`) | Draft · Published · Archived |
| Manage projects (`47:713`) | Manage projects ↗ |
| Inbox (`47:715`, `47:716`) | Inbox — New comments and enquiries appear here. |
| Comments summary (`47:718`, `47:719`) | Comments — `{count}` new · empty: No new comments. |
| Enquiries summary (`47:722`, `47:723`) | Contact enquiries — `{count}` unread · empty: No new enquiries. |
| Inbox note (`47:725`) | Remove design-review note. |

### Content lists

Frames: **06a · Admin — Projects** (`47:726`), **06b · Admin — Playground** (`47:814`), **06c · Admin — Writing** (`47:914`).

| Figma layer | Copy |
|---|---|
| Projects heading and description (`47:758`, `47:759`) | Projects — Add work, manage drafts and connect Behance content. |
| Playground heading and description (`47:846`, `47:847`) | Playground — Manage small products, prototypes and mini case studies. |
| Writing heading and description (`47:946`, `47:947`) | Writing — Write, edit and publish blog posts. |
| Create buttons (`I47:760;6:20`; playground equivalent; `I47:948;6:20`) | New project + · New experiment + · New post + |
| Filters (`47:763`, `47:765`, `47:767`, and equivalent lists) | All · Drafts · Published · Archived |
| Search (`47:769`, `47:857`, `47:957`) | Search projects · Search playground · Search writing |
| Columns (`47:771`–`47:775`) | Title · Category · Format · Status · Action |
| Row metadata (`47:782`) | Updated `{item.updatedAt}` |
| Formats (`47:784`, etc.) | Case study · Behance embed · Image gallery · Mini case study · Article |
| Edit action (`I47:787;6:30`) | Edit ↗ |
| Table footer (`47:813`, `47:913`, `47:1001`) | `{count}` projects · `{count}` experiments · `{count}` posts (use singular when count is 1: 1 project, 1 experiment, 1 post) |
| Additional row actions (new) | Preview · Move up · Move down · Feature on Home · Remove from Home · Publish · Unpublish · Archive · Restore · Delete |

### Editors

Frames: **06d · Admin — Project editor** (`47:1002`) and **06e · Admin — Post editor** (`47:1074`).

| Figma layer | Copy |
|---|---|
| Back links (`I47:1034;6:30`, `I47:1106;6:30`) | ← Projects · ← Writing |
| Headings (`47:1036`, `47:1108`) | New project / Edit project · New blog post / Edit blog post · New experiment / Edit experiment |
| Description (`47:1037`) | Draft and preview content before publishing. |
| Project title (`47:1039`, `47:1041`) | Project title — Name of your project |
| Category (`47:1042`, `47:1044`) | Category — Select a category ▾ |
| Project role (`47:1045`, `47:1047`) | Project role — Your role |
| Short description (`47:1048`, `47:1050`) | Short description — What is this project about? |
| Behance embed URL (`47:1051`, `47:1053`) | Behance embed URL — Paste the official Behance embed URL (optional) |
| Invalid Behance URL (new) | Use an official Behance embed URL. |
| Case study content (`47:1054`, `47:1056`) | Case study content — Add text, images, embeds and sections… |
| Post title (`47:1111`, `47:1113`) | Post title — Enter a title |
| Excerpt (`47:1114`, `47:1116`) | Excerpt — A short summary of this post |
| Article content (`47:1117`, `47:1119`) | Article content — Start writing your post… |
| Additional project fields (new) | Subtitle · URL slug · Date · Collaborators · Tools · Cover image · External link · Featured |
| Additional experiment fields (new) | Experiment title · Date · Tools · Demo link · Source link · Create a detail page |
| Additional post fields (new) | URL slug · Tags · Publication date |
| Content block actions (new) | Add section · Text · Heading · Image · Gallery · Video · Behance embed · External demo · Remove block |
| Media fields (new) | Alt text — Describe the image · Caption — Optional caption · Replace image · Remove image |
| Metadata fields (new) | Search & sharing — Page title · Meta description · Social preview image |
| Preview (`47:1058`) | Preview |
| Cover upload (`47:1062`, `I47:1063;6:30`, `47:1125`, `I47:1126;6:30`) | Add cover image · Upload image |
| Visibility (`47:1066`, `47:1068`) | Visibility — Draft / Published |
| Draft note (`47:1069`) | Only published content appears on the public site. |
| Save draft / Publish (`I47:1070;6:30`, `I47:1072;6:20`) | Save draft · Publish |

### Other content modules (new; not separately drawn in Figma)

| Module | Copy |
|---|---|
| Canvas photos | Canvas photos — Manage the photos visitors see when they zoom out. · Add photo + · Title · Caption · Alt text · Position · Show on site · Hide from site |
| Homebase | Homebase — Edit your setup photo and its annotations. · Replace setup photo · Add annotation + · Annotation label · Annotation note · Remove annotation |
| About | About — Edit your introduction, skills and experience. · Introduction · Skills · Tools · Experience · Add experience + · Position · Organisation · Organisation logo · Start date · End date · I currently work here · Education · Résumé link |
| Settings | Settings — Edit site copy, links and default page metadata. · Site name · Contact email · Location · Default page title · Default description |

### Comments and enquiries

Frames: **06f · Admin — Comments** (`47:1137`) and **06g · Admin — Contact enquiries** (`47:1206`).

| Figma layer | Copy |
|---|---|
| Comments heading and description (`47:1170`) | Comments — Review messages pinned to areas of your portfolio. |
| Comment filters (`47:1174`, `47:1176`) | All · New · Resolved · Archived |
| Comment list row | `{comment.author}` — `{comment.excerpt}` — `{comment.page}` · `{comment.date}` |
| Comment detail (`47:1184`, `47:1185`, `47:1198`, `47:1199`, `47:1200`, `47:1201`) | Pinned comment — `{comment.page}` / `{comment.section}` · `{comment.number}` · Comment — `{comment.text}` · `{comment.author}` · `{comment.date}` |
| Area preview (`47:1187`) | `{comment.section}` |
| Comment actions (`I47:1202;6:20`, `I47:1204;6:30`) | Mark resolved · Archive · Delete |
| Select a comment (new) | Select a comment to review it. |
| Enquiries heading and description (`47:1239`) | See messages sent through the contact form. — heading: Contact enquiries |
| Enquiry filters (`47:1243`, `47:1245`) | All · Unread · Read · Replied · Archived |
| Enquiry detail (`47:1256`, `47:1260`, `47:1262`, `47:1263`) | From: `{enquiry.name}` · `{enquiry.email}` · Topic: `{enquiry.subject}` · Received: `{enquiry.date}` · Message: `{enquiry.message}` |
| Enquiry actions (`I47:1264;6:20`, `I47:1266;6:30`) | Reply by email ↗ · Mark as read · Mark as unread · Mark as replied · Archive |
| Select an enquiry (new) | Select an enquiry to read it. |

### Social activity

Frame: **06h · Admin — Social activity** (`47:1268`). Automatic syncing is on hold, so these labels describe manual updates.

| Figma layer | Copy |
|---|---|
| Description (`47:1301`) | Add your social profiles and mark your latest posts. |
| Badges (`47:1304`, `47:1313`, `47:1322`) | Bē · ◎ · X |
| Platforms (`47:1305`, `47:1314`, `47:1323`) | Behance · Instagram · X / Twitter |
| Platform descriptions (`47:1306`, `47:1315`, `47:1324`) | Projects & creative work · Experiments and process · @samvetica |
| Status (`47:1308`) | Not added · Visible on site · Hidden |
| Connect buttons (`I47:1309;6:30`, `I47:1318;6:30`) | Add profile · Edit profile |
| Profile fields (new) | Profile URL · Latest post URL · Latest post date · Show “New post” badge · Show profile on site |
| Latest posts (`47:1330`) | Latest posts |
| Empty state (`47:1331`) | Add a latest post to show it on your site. |
| Note (`47:1332`) | “New” badges appear only for posts you mark as new. |

### Sign in

Frame: **06i · Admin — Sign in** (`47:1333`). Decided 2027-01-01: password-only login on a secret slug (no Google). Use the Figma password field; drop the email field.

| Figma layer / state | Copy |
|---|---|
| Heading and description (`47:1336`, `47:1337`) | Sign in to your dashboard — Private portfolio workspace |
| Password field label and placeholder | Password — Enter your password |
| Submit button | Unlock dashboard |
| Signing in (new) | Signing in… |
| Wrong password (new) | That password didn’t work. Try again. |
| Too many attempts (new) | Too many tries. Wait a few minutes and try again. |
| Session expired (new) | Your session ended. Sign in again to continue. |
| Back to site (new) | Back to site ↗ |

### Shared dashboard states

| State | Copy |
|---|---|
| Loading | Loading… |
| Load error | Couldn’t load this content. Try again. |
| Saving | Saving… |
| Saved | Saved. |
| Save error | Couldn’t save your changes. They’re still here; try again. |
| Published / unpublished | Published. It’s now live on your site. · Unpublished. This is now a draft. |
| Upload in progress / error | Uploading… · Couldn’t upload this file. Try another image. |
| Required field | `{field}` is required. |
| Invalid URL | Enter a valid URL. |
| Empty recent content | Nothing here yet. Content you create will appear here. |
| Empty projects | No projects yet. Add your first project. |
| Empty playground | No experiments yet. Add your first experiment. |
| Empty writing | No posts yet. Write your first post. |
| Empty comments (`47:1182`) | No comments yet. Visitor comments will appear here. |
| Empty enquiries (`47:1251`) | No enquiries yet. Messages from the contact form will appear here. |
| Empty canvas photos | No photos yet. Add photos for the zoomed-out canvas. |
| Empty filtered view | Nothing matches this filter. |
| No search results | No results for “`{query}`”. |
| Unsaved changes | You have unsaved changes. Leave without saving? — Stay · Discard changes |
| Archive confirmation | Archive “`{item.title}`”? It will be removed from the public site. — Cancel · Archive |
| Delete comment / item confirmation | Delete “`{item.title}`” permanently? This can’t be undone. — Cancel · Delete |
| Delete comment confirmation (specific) | Delete this comment permanently? This can’t be undone. — Cancel · Delete |

---

## 12. SEO and social metadata

- **Site name:** Samarth Saluja
- **Title template:** `%s | Samarth Saluja`
- **Default title (Home):** Samarth Saluja — Learning through experimenting
- **Site URL:** [TODO: final canonical domain]
- **X creator:** @samvetica
- **Default social image:** Samarth Saluja name mark and face illustration. Alt text: Samarth Saluja — Learning through experimenting
- Open Graph site name: Samarth Saluja. X card: `summary_large_image`.

In Next.js, pass the child title only (for example, `Works`); the template adds ` | Samarth Saluja`. Home uses the default title without the suffix.

| Route | Page title value | Final title | Meta description | OG/X title | OG/X description |
|---|---|---|---|---|---|
| / | Samarth Saluja — Learning through experimenting | Samarth Saluja — Learning through experimenting | Explore Samarth Saluja’s digital product design work, including MissOut and Paradym, plus his graphic design, 3D projects, writing and experiments. | Samarth Saluja — Learning through experimenting | Explore Samarth Saluja’s digital product design work, including MissOut and Paradym, plus his graphic design, 3D projects, writing and experiments. |
| /works | Works | Works \| Samarth Saluja | Browse Samarth Saluja’s product case studies, including MissOut, Paradym and Surge, alongside packaging, typography, 3D concepts and interactive work. | Works \| Samarth Saluja | Browse Samarth Saluja’s product case studies, including MissOut, Paradym and Surge, alongside packaging, typography, 3D concepts and interactive work. |
| /playground | Playground | Playground \| Samarth Saluja | Take a look at Samarth Saluja’s smaller products, prototypes and short experiments, and read his notes on design, ideas and what he’s learning. | Playground \| Samarth Saluja | Take a look at Samarth Saluja’s smaller products, prototypes and short experiments, and read his notes on design, ideas and what he’s learning. |
| /playground (Writing view) | Writing | Writing \| Samarth Saluja | Read notes from Samarth Saluja on digital product design, creative projects and experiments, and see what he’s been making and learning lately. | Writing \| Samarth Saluja | Read notes from Samarth Saluja on digital product design, creative projects and experiments, and see what he’s been making and learning lately. |
| /about | About | About \| Samarth Saluja | I’m Samarth Saluja, a second-year student at BITS Design School and co-founder of MissOut. See my design skills, experience and the tools I use. | About \| Samarth Saluja | I’m Samarth Saluja, a second-year student at BITS Design School and co-founder of MissOut. See my design skills, experience and the tools I use. |
| /contact | Contact | Contact \| Samarth Saluja | Get in touch with Samarth Saluja about digital product design jobs, collaborations or anything else you’d like to share. Send a message here. | Contact \| Samarth Saluja | Get in touch with Samarth Saluja about digital product design jobs, collaborations or anything else you’d like to share. Send a message here. |

### Dynamic metadata templates

| Route | Title value | Meta description | OG/X title | OG/X description |
|---|---|---|---|---|
| /works/[slug] | `{project.title}` | `{project.summary}` See the project in Samarth Saluja’s portfolio, along with more of his digital product and creative design work. | `{project.title}` \| Samarth Saluja | Same as meta description |
| /playground/[slug] | `{experiment.title}` | `{experiment.summary}` Find this experiment and more in Samarth Saluja’s Playground, a collection of smaller projects, prototypes and ideas. | `{experiment.title}` \| Samarth Saluja | Same as meta description |
| /blog/[slug] | `{post.title}` | `{post.excerpt}` Read the full article by Samarth Saluja and find more notes on design and experiments in his Playground. | `{post.title}` \| Samarth Saluja | Same as meta description |

Title and description rules for dynamic pages:
- Final title must be **60 characters or fewer**. If the full title is too long, use the item title alone; if that is still too long, write a shorter custom SEO title.
- Meta description must be **140–160 characters**. Store an optional custom meta description per item. Otherwise generate one from the fallback sentences below, which are already 140–160 characters, or trim/expand the generated text at a word boundary.
- Use the project, experiment or article cover as the social image, falling back to the default social image.
- Use Open Graph type `article` for blog posts and `website` for other pages.

| Route | Fallback meta description (140–160 characters) |
|---|---|
| /works/[slug] | Take a closer look at this project by Samarth Saluja, a digital product designer and co-founder of MissOut, and explore more of his design work. |
| /playground/[slug] | Explore this experiment by Samarth Saluja and find more small projects, prototypes and ideas in his Playground, along with his notes and writing. |
| /blog/[slug] | Read this article by Samarth Saluja, with notes on digital product design, creative projects and experiments, and browse more of his writing. |

| Other route | Title value | Meta description | Indexing |
|---|---|---|---|
| 404 | Page not found | This page doesn’t exist or has moved. Go back to Samarth Saluja’s portfolio to see his digital product design work, creative projects and writing. | noindex |
| Secret dashboard slug and draft previews | Dashboard | Private portfolio dashboard. | noindex, nofollow |

The 404 OG/X title and description use the same title and description. Private pages need no social preview.

## 13. Figma coverage

All text layers on **Portfolio • Final UI** were read, including text inside component instances and hidden layers. Repeated desktop, prototype and mobile slots use the same copy as the corresponding primary layer above. The Figma-only index (**51:900**), design-system documentation (**51:984**) and implementation notes (**62:927**) are not public website content; the design system's input error (**51:1114**) should match the contact form: “Enter a valid email address.”
