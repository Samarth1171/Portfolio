# Design tokens — Samarth Saluja portfolio (Final UI)

Source: Figma file `vJ6tJeqNvVAHG00DJ7rokg`, page `44:19` “Portfolio • Final UI”. Every value below was read from the file (variables, text styles, node properties, design-system labels, or the CSS variables in get_design_context). Nothing is estimated.

- The file's local variables were created for an earlier warm palette (mode 'Value') and a later 'Monochrome' mode. The Final UI uses the cool-grey values: the design-system frame 51:984 labels and the CSS variables emitted by get_design_context match the Monochrome mode values.
- Counts are occurrences of visible nodes on page 44:19 (all frames on the Final UI page).
- No local paint, effect or grid styles exist in the file; shadows and radii were read from nodes.

## Fonts

| Family | Weights used | Google Fonts? | Usage |
|---|---|---|---|
| Inter | Regular, Medium, Semi Bold, Bold | Yes (https://fonts.google.com/specimen/Inter) | UI text, body |
| Space Grotesk | Bold | Yes (https://fonts.google.com/specimen/Space+Grotesk) | Display / section headings |
| IBM Plex Mono | Regular | Yes (https://fonts.google.com/specimen/IBM+Plex+Mono) | Small labels (text style Portfolio / Label) |

## Design-system colour swatches (frame 51:984)

| Label | Hex | Node |
|---|---|---|
| White | #FFFFFF | 51:987 |
| Canvas | #F2F3F4 | 51:990 |
| Border | #DDDFE2 | 51:993 |
| Ink | #171719 | 51:996 |
| Selection | #0D99FF | 51:999 |
| Comment | #8057D5 | 51:1002 |
| Samarth cursor | #8A3434 | 51:1005 |

The design-system note on that frame reads: “Neutral surfaces and type · color reserved for selection, comments and cursor labels.”

## CSS variables emitted by get_design_context

| Variable | Value |
|---|---|
| `--color-surface` | white |
| `--color-paper` | #f8f8f9 |
| `--color-canvas` | #f2f3f4 |
| `--color-border` | #dddfe2 |
| `--color-ink` | #171719 |
| `--color-muted-text` | #717176 |
| `--color-brand` | #212123 |
| `--color-brand-hover` | #343437 |
| `--color-brand-pressed` | #111113 |
| `--color-selection` | #303136 |
| `--color-selection-soft` | #e3e4e6 |
| `--color-disabled` | #e5e6e9 |
| `--color-accent` | #dfe0e2 |
| `--color-accent-soft` | #edeef0 |
| `--color-mint` | #f3f3f4 |
| `--canvas-selection` | #0d99ff |
| `--canvas-comment` | #8057d5 |
| `--canvas-samarth` | #8a3434 |
| `--space-sm` | 8px |
| `--space-md` | 12px |
| `--radius-sm` | 6px |
| `--radius-md` | 10px |

## Figma variables

| Name | Type | Values by mode |
|---|---|---|
| palette/paper | COLOR | Portfolio / Primitives / Value: #fbfaf7; Portfolio / Primitives / Monochrome: #f8f8f9 |
| palette/white | COLOR | Portfolio / Primitives / Value: #ffffff; Portfolio / Primitives / Monochrome: #ffffff |
| palette/chrome | COLOR | Portfolio / Primitives / Value: #ffffff; Portfolio / Primitives / Monochrome: #ffffff |
| palette/canvas | COLOR | Portfolio / Primitives / Value: #f3f1ec; Portfolio / Primitives / Monochrome: #f2f3f4 |
| palette/ink | COLOR | Portfolio / Primitives / Value: #1c1b1a; Portfolio / Primitives / Monochrome: #171719 |
| palette/subtle | COLOR | Portfolio / Primitives / Value: #76736e; Portfolio / Primitives / Monochrome: #717176 |
| palette/line | COLOR | Portfolio / Primitives / Value: #e7e4de; Portfolio / Primitives / Monochrome: #dddfe2 |
| palette/maroon | COLOR | Portfolio / Primitives / Value: #7a0f0f; Portfolio / Primitives / Monochrome: #212123 |
| palette/maroonHover | COLOR | Portfolio / Primitives / Value: #941b1b; Portfolio / Primitives / Monochrome: #343437 |
| palette/maroonPress | COLOR | Portfolio / Primitives / Value: #5c0a0a; Portfolio / Primitives / Monochrome: #111113 |
| palette/yellow | COLOR | Portfolio / Primitives / Value: #ffb81c; Portfolio / Primitives / Monochrome: #dfe0e2 |
| palette/butter | COLOR | Portfolio / Primitives / Value: #fff1cc; Portfolio / Primitives / Monochrome: #edeef0 |
| palette/blue | COLOR | Portfolio / Primitives / Value: #0d99ff; Portfolio / Primitives / Monochrome: #303136 |
| palette/blueLight | COLOR | Portfolio / Primitives / Value: #e5f4ff; Portfolio / Primitives / Monochrome: #e3e4e6 |
| palette/lavender | COLOR | Portfolio / Primitives / Value: #ede7ff; Portfolio / Primitives / Monochrome: #f0f1f2 |
| palette/mint | COLOR | Portfolio / Primitives / Value: #ddf5e6; Portfolio / Primitives / Monochrome: #f3f3f4 |
| palette/green | COLOR | Portfolio / Primitives / Value: #14ae5c; Portfolio / Primitives / Monochrome: #505155 |
| palette/muted | COLOR | Portfolio / Primitives / Value: #eceae6; Portfolio / Primitives / Monochrome: #e5e6e9 |
| palette/blueDark | COLOR | Portfolio / Primitives / Value: #0a7fd6; Portfolio / Primitives / Monochrome: #1e1f22 |
| color/surface | COLOR | Portfolio / Semantic / Light: alias -> palette/white |
| color/chrome | COLOR | Portfolio / Semantic / Light: alias -> palette/chrome |
| color/canvas | COLOR | Portfolio / Semantic / Light: alias -> palette/canvas |
| color/paper | COLOR | Portfolio / Semantic / Light: alias -> palette/paper |
| color/ink | COLOR | Portfolio / Semantic / Light: alias -> palette/ink |
| color/mutedText | COLOR | Portfolio / Semantic / Light: alias -> palette/subtle |
| color/border | COLOR | Portfolio / Semantic / Light: alias -> palette/line |
| color/brand | COLOR | Portfolio / Semantic / Light: alias -> palette/maroon |
| color/brandHover | COLOR | Portfolio / Semantic / Light: alias -> palette/maroonHover |
| color/brandPressed | COLOR | Portfolio / Semantic / Light: alias -> palette/maroonPress |
| color/accent | COLOR | Portfolio / Semantic / Light: alias -> palette/yellow |
| color/accentSoft | COLOR | Portfolio / Semantic / Light: alias -> palette/butter |
| color/selection | COLOR | Portfolio / Semantic / Light: alias -> palette/blue |
| color/selectionSoft | COLOR | Portfolio / Semantic / Light: alias -> palette/blueLight |
| color/selectionPressed | COLOR | Portfolio / Semantic / Light: alias -> palette/blueDark |
| color/lavender | COLOR | Portfolio / Semantic / Light: alias -> palette/lavender |
| color/mint | COLOR | Portfolio / Semantic / Light: alias -> palette/mint |
| color/success | COLOR | Portfolio / Semantic / Light: alias -> palette/green |
| color/disabled | COLOR | Portfolio / Semantic / Light: alias -> palette/muted |
| spacing/xs | FLOAT | Portfolio / Semantic / Light: 4 |
| spacing/sm | FLOAT | Portfolio / Semantic / Light: 8 |
| spacing/md | FLOAT | Portfolio / Semantic / Light: 12 |
| spacing/lg | FLOAT | Portfolio / Semantic / Light: 16 |
| spacing/xl | FLOAT | Portfolio / Semantic / Light: 24 |
| spacing/xxl | FLOAT | Portfolio / Semantic / Light: 32 |
| radius/sm | FLOAT | Portfolio / Semantic / Light: 6 |
| radius/md | FLOAT | Portfolio / Semantic / Light: 10 |
| radius/lg | FLOAT | Portfolio / Semantic / Light: 16 |
| radius/pill | FLOAT | Portfolio / Semantic / Light: 100 |
| palette/sticky | COLOR | Portfolio / Primitives / Value: #ffe26b; Portfolio / Primitives / Monochrome: #ffffff |
| color/sticky | COLOR | Portfolio / Semantic / Light: alias -> palette/sticky |
| selected/title | STRING | Portfolio / Photo board prototype / Mode 1: My setup |
| selected/caption | STRING | Portfolio / Photo board prototype / Mode 1: Add a note about my workspace. |
| selected/asset label | STRING | Portfolio / Photo board prototype / Mode 1: Photo 01 / image |
| selected/dimensions | STRING | Portfolio / Photo board prototype / Mode 1: Image placeholder · 288 × 172 |
| photo/1/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: True |
| photo/2/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: False |
| photo/3/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: False |
| photo/4/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: False |
| photo/5/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: False |
| photo/6/selected | BOOLEAN | Portfolio / Photo board prototype / Mode 1: False |
| selection | COLOR | Portfolio / Canvas accents / Mode 1: #0d99ff |
| comment | COLOR | Portfolio / Canvas accents / Mode 1: #8057d5 |
| samarth | COLOR | Portfolio / Canvas accents / Mode 1: #8a3434 |
| has sample stroke | BOOLEAN | Portfolio / Scribble prototype / Mode 1: True |

## Text styles (local)

| Style | Family | Weight | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| Portfolio / Display | Space Grotesk | Bold | 64 | 66px | 0% |
| Portfolio / Title | Space Grotesk | Bold | 28 | 32px | 0% |
| Portfolio / Heading | Inter | Semi Bold | 16 | 22px | 0% |
| Portfolio / Body | Inter | Regular | 15 | 23px | 0% |
| Portfolio / UI | Inter | Medium | 14 | 20px | 0% |
| Portfolio / Small | Inter | Regular | 12 | 18px | 0% |
| Portfolio / Label | IBM Plex Mono | Regular | 11 | 16px | 0% |

## Typography actually used on the Final UI page (visible text, grouped by family/weight/size/line height/letter spacing)

| Count | Family | Weight | Size | Line height | Letter spacing | Colours | Named style |
|---|---|---|---|---|---|---|---|
| 361 | Inter | Medium | 14 | 20px | 0% | #171719 (268), #ffffff (50), #303136 (22), #717176 (21) | Portfolio / UI |
| 276 | Inter | Regular | 12 | 18px | 0px | #717176 (224), #171719 (38), #ffffff (6), #1c1b1a (5), #76736e (2), #0d99ff (1) |  |
| 145 | Inter | Medium | 14 | 20px | 0px | #171719 (108), #717176 (22), #ffffff (10), #76736e (4), #1c1b1a (1) |  |
| 108 | Inter | Regular | 15 | 23px | 0px | #717176 (69), #171719 (39) |  |
| 91 | Inter | Semi Bold | 16 | 22px | 0px | #171719 (79), #717176 (11), #ffffff (1) |  |
| 88 | Inter | Medium | 18 | 24px | 0% | #717176 (70), #212123 (18) |  |
| 71 | Inter | Regular | 12 | 18px | 0% | #717176 (69), #171719 (2) | Portfolio / Small |
| 70 | Inter | Medium | 12 | 16px | 0% | #717176 (56), #212123 (14) |  |
| 38 | Inter | Medium | 14 | auto | 0% | #171719 (35), #ffffff (2), #70747d (1) |  |
| 34 | Inter | Semi Bold | 16 | 22px | 0% | #171719 (31), #717176 (2), #ffffff (1) | Portfolio / Heading |
| 29 | Inter | Regular | 11 | 16px | 0px | #717176 (25), #171719 (4) |  |
| 24 | Space Grotesk | Bold | 120 | 132px | 0px | #94999e (18), #171719 (6) |  |
| 22 | Inter | Regular | 15 | 17px | 0px | #717176 (22) |  |
| 20 | Inter | Medium | 12 | 18px | 0% | #ffffff (16), #171719 (4) |  |
| 18 | Inter | Semi Bold | 13 | auto | 0% | #17171a (18) |  |
| 17 | IBM Plex Mono | Regular | 11 | 16px | 0% | #717176 (10), #0d99ff (4), #ffffff (3) | Portfolio / Label |
| 14 | Inter | Semi Bold | 14 | 17px | 0px | #171719 (14) |  |
| 14 | Inter | Medium | 11 | 15px | 0% | #ffffff (14) |  |
| 13 | Space Grotesk | Bold | 28 | 32px | 0px | #171719 (13) |  |
| 12 | Inter | Regular | 14 | auto | 0% | #70747d (6), #343638 (4), #171719 (2) |  |
| 12 | Inter | Semi Bold | 11 | auto | 0% | #171719 (12) |  |
| 12 | Inter | Regular | 11 | 13px | 0px | #717176 (12) |  |
| 11 | Inter | Semi Bold | 19 | 23px | 0px | #171719 (11) |  |
| 11 | Inter | Semi Bold | 16 | 19px | 0px | #171719 (11) |  |
| 10 | Space Grotesk | Bold | 39 | 47px | 0px | #171719 (10) |  |
| 10 | Space Grotesk | Bold | 25 | 30px | 0px | #171719 (10) |  |
| 9 | Inter | Regular | 18 | 22px | 0px | #717176 (7), #171719 (2) |  |
| 9 | Inter | Semi Bold | 17 | 20px | 0px | #171719 (9) |  |
| 8 | Inter | Bold | 14 | 20px | 0% | #ffffff (4), #171719 (4) |  |
| 8 | Inter | Regular | 16 | 19px | 0px | #717176 (7), #171719 (1) |  |
| 7 | Inter | Medium | 21 | auto | 0% | #171719 (4), #70747d (3) |  |
| 7 | Space Grotesk | Bold | 23 | auto | 0% | #171719 (7) |  |
| 6 | Inter | Semi Bold | 19 | 21px | 0px | #717176 (6) |  |
| 6 | Inter | Regular | 12 | 13px | 0px | #0d99ff (6) |  |
| 6 | Inter | Medium | 14 | 15px | 0px | #717176 (6) |  |
| 6 | Space Grotesk | Bold | 26.45 | auto | 0% | #171719 (6) |  |
| 6 | Inter | Regular | 16.1 | auto | 0% | #70747d (6) |  |
| 6 | Inter | Semi Bold | 26 | 32px | 0% | #717176 (6) |  |
| 6 | Inter | Regular | 9.84 | 14.76px | 0px | #717176 (4), #ffffff (2) |  |
| 6 | Space Grotesk | Bold | 27 | 32px | 0px | #171719 (6) |  |
| 6 | Inter | Semi Bold | 20 | 24px | 0px | #171719 (6) |  |
| 5 | Space Grotesk | Bold | 28 | 32px | 0% | #171719 (5) | Portfolio / Title |
| 5 | Inter | Medium | 15 | auto | 0% | #171719 (5) |  |
| 5 | Inter | Regular | 19 | 23px | 0px | #171719 (3), #717176 (2) |  |
| 5 | Space Grotesk | Bold | 28 | 34px | 0px | #171719 (5) |  |
| 4 | Inter | Semi Bold | 25 | 30px | 0% | #717176 (4) |  |
| 4 | Inter | Semi Bold | 18 | 24px | 0% | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 56 | 66px | 0% | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 46 | 54px | 0% | #171719 (4) |  |
| 4 | Inter | Regular | 18 | 21px | 0% | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 31 | 37px | 0px | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 54 | 65px | 0px | #171719 (4) |  |
| 4 | Inter | Regular | 15 | auto | 0% | #70747d (4) |  |
| 4 | Inter | Medium | 16 | auto | 0% | #171719 (3), #70747d (1) |  |
| 4 | Space Grotesk | Bold | 24 | 29px | 0px | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 48 | 58px | 0px | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 36 | 43px | 0px | #171719 (4) |  |
| 4 | Space Grotesk | Bold | 66 | 79px | 0px | #717176 (3), #171719 (1) |  |
| 3 | Space Grotesk | Bold | 43 | auto | 0% | #171719 (3) |  |
| 3 | Inter | Medium | 17 | auto | 0% | #70747d (2), #171719 (1) |  |
| 3 | Inter | Regular | 17 | 20px | 0px | #717176 (3) |  |
| 3 | Space Grotesk | Bold | 44 | 53px | 0px | #171719 (3) |  |
| 3 | Inter | Semi Bold | 22 | 26px | 0px | #171719 (3) |  |
| 3 | Inter | Semi Bold | 14.76 | 18.04px | 0px | #171719 (3) |  |
| 3 | Space Grotesk | Bold | 32 | 38px | 0px | #171719 (3) |  |
| 3 | Inter | Medium | 13 | 16px | 0px | #171719 (3) |  |
| 3 | Space Grotesk | Bold | 21 | 25px | 0px | #171719 (3) |  |
| 2 | Inter | Semi Bold | 12 | 18px | 0% | #171719 (2) |  |
| 2 | Space Grotesk | Bold | 24 | auto | 0% | #171719 (2) |  |
| 2 | Inter | Regular | 24 | auto | 0% | #171719 (2) |  |
| 2 | Space Grotesk | Bold | 72 | auto | 0% | #171719 (2) |  |
| 2 | Inter | Regular | 25 | auto | 0% | #70747d (2) |  |
| 2 | IBM Plex Mono | Regular | 17 | auto | 0% | #70747d (2) |  |
| 2 | IBM Plex Mono | Regular | 14 | auto | 0% | #70747d (2) |  |
| 2 | Space Grotesk | Bold | 52 | 61px | 0% | #171719 (2) |  |
| 2 | Inter | Semi Bold | 31 | 36px | 0px | #171719 (2) |  |
| 2 | Inter | Regular | 240 | 100% | -6px | #171719 (2) |  |
| 2 | Inter | Regular | 13 | 15px | 0px | #717176 (2) |  |
| 2 | Inter | Medium | 14 | 16px | 0px | #171719 (2) |  |
| 2 | Inter | Medium | 8.12 | 11.6px | 0% | #ffffff (1), #171719 (1) |  |
| 2 | Inter | Regular | 20 | 24px | 0px | #717176 (2) |  |
| 2 | Inter | Semi Bold | 22 | 23px | 0px | #171719 (2) |  |
| 2 | Inter | Regular | 18 | 20px | 0px | #171719 (2) |  |
| 2 | Inter | Regular | 17 | 23px | 0px | #171719 (2) |  |
| 2 | Inter | Regular | 16 | 18px | 0px | #70747d (2) |  |
| 2 | Inter | Semi Bold | 18 | 22px | 0px | #717176 (1), #171719 (1) |  |
| 2 | Inter | Medium | 9 | 13.5px | 0% | #ffffff (2) |  |
| 2 | Space Grotesk | Bold | 30 | 36px | 0px | #171719 (2) |  |
| 2 | Space Grotesk | Bold | 38 | 46px | 0px | #171719 (2) |  |
| 2 | Space Grotesk | Bold | 26 | 31px | 0px | #171719 (2) |  |
| 2 | Inter | Regular | 14 | 18px | 0px | #171719 (2) |  |
| 2 | Inter | Semi Bold | 18 | auto | 0% | #171719 (2) |  |
| 2 | Inter | Regular | 13 | auto | 0% | #70747d (2) |  |
| 1 | Inter | Semi Bold | 16 | 20px | 0% | #717176 (1) |  |
| 1 | Space Grotesk | Bold | 16 | 21px | 0% | #171719 (1) |  |
| 1 | Inter | Regular | 6.6 | 9.6px | 0px | #171719 (1) |  |
| 1 | Inter | Semi Bold | 10.8 | 14.4px | 0% | #171719 (1) |  |
| 1 | Inter | Regular | 15 | 23px | 0% | #717176 (1) | Portfolio / Body |
| 1 | Space Grotesk | Bold | 104 | 116px | 0px | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 180 | auto | 0% | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 170 | auto | 0% | #ff7858 (1) |  |
| 1 | Inter | Medium | 22 | auto | 0% | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 150 | auto | 0% | #24b578 (1) |  |
| 1 | Space Grotesk | Bold | 29 | auto | 0% | #171719 (1) |  |
| 1 | Inter | Regular | 16 | auto | 0% | #70747d (1) |  |
| 1 | Space Grotesk | Bold | 42 | 50px | 0px | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 50 | 60px | 0px | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 46 | 55px | 0px | #171719 (1) |  |
| 1 | Inter | Regular | 22 | 26px | 0px | #171719 (1) |  |
| 1 | Inter | Semi Bold | 15 | auto | 0% | #ffffff (1) |  |
| 1 | Inter | Regular | 20 | auto | 0% | #70747d (1) |  |
| 1 | Space Grotesk | Bold | 62 | auto | 0% | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 36 | auto | 0% | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 65 | 78px | 0px | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 30 | auto | 0% | #171719 (1) |  |
| 1 | Space Grotesk | Bold | 33 | 40px | 0px | #171719 (1) |  |
| 1 | Inter | Medium | 12 | auto | 0% | #ffffff (1) |  |
| 1 | Space Grotesk | Bold | 31 | auto | 0% | #171719 (1) |  |
| 1 | Inter | Regular | 17 | auto | 0% | #70747d (1) |  |
| 1 | Space Grotesk | Bold | 38 | auto | 0% | #171719 (1) |  |
| 1 | Inter | Regular | 23 | auto | 0% | #171719 (1) |  |

## Colours observed on visible nodes (fills and text)

| Value | As fill | As text |
|---|---|---|
| #171719 | 44 | 875 |
| #d5d7db | 858 | 0 |
| #ffffff | 708 | 114 |
| #717176 | 0 | 671 |
| #dddfe2 | 343 | 0 |
| #f8f8f9 | 217 | 0 |
| #ffd75b | 202 | 0 |
| #212123 | 65 | 32 |
| #e2e4ea | 68 | 0 |
| #303136 | 38 | 22 |
| #0d99ff | 29 | 11 |
| #f2f3f4 | 39 | 0 |
| #bba7f6 | 36 | 0 |
| #70747d | 0 | 36 |
| #8a3434 | 26 | 0 |
| #e3e4e6 | 26 | 0 |
| #111111 | 25 | 0 |
| #ff9a73 | 21 | 0 |
| #c9cbd0 | 20 | 0 |
| #cdd0d5 | 20 | 0 |
| #17171a | 0 | 18 |
| #94999e | 0 | 18 |
| #dadde0 | 16 | 0 |
| #e6e8ec | 10 | 0 |
| #8057d5 | 9 | 0 |
| #76736e | 0 | 9 |
| #91b6ff | 8 | 0 |
| #27292c | 8 | 0 |
| #dfff69 | 7 | 0 |
| #92dca7 | 6 | 0 |
| #d3d6d9 | 6 | 0 |
| #1c1b1a | 0 | 6 |
| #d7d7d7 | 5 | 0 |
| #edeef0 | 5 | 0 |
| #e5e6e9 | 5 | 0 |
| #b9bdc2 | 5 | 0 |
| #f3f3f4 | 4 | 0 |
| #505155 | 4 | 0 |
| #dfe0e2 | 4 | 0 |
| #dadde1 | 4 | 0 |
| #343638 | 0 | 4 |
| #202327 | 4 | 0 |
| #23262b | 4 | 0 |
| #f4b5e6 | 4 | 0 |
| #b9d2ff | 3 | 0 |
| #cebdf7 | 3 | 0 |
| #f8f9fa | 2 | 0 |
| #dadde2 | 2 | 0 |
| #cdd1d6 | 2 | 0 |
| #f4f5f7 | 2 | 0 |
| #f7f7f8 | 2 | 0 |
| #e2e4e7 | 2 | 0 |
| #242527 | 2 | 0 |
| #cbd0d6 | 2 | 0 |
| #4b36a5 | 1 | 0 |
| #ff7858 | 0 | 1 |
| #3ebf83 | 1 | 0 |
| #24b578 | 0 | 1 |
| #36383b | 1 | 0 |
| #d9dce1 | 1 | 0 |
| #ccd0d4 | 1 | 0 |
| #c7cacf | 1 | 0 |
| #343437 | 1 | 0 |
| #111113 | 1 | 0 |
| #fbfaf7 | 1 | 0 |

## Corner radii (px)

| Value | Count |
|---|---|
| `10` | 260 |
| `11` | 161 |
| `6` | 145 |
| `8` | 110 |
| `1` | 100 |
| `9` | 85 |
| `13` | 31 |
| `5` | 28 |
| `18` | 26 |
| `12` | 25 |
| `3` | 23 |
| `14` | 22 |
| `15` | 14 |
| `16` | 12 |
| `5.75` | 10 |
| `4` | 8 |
| `7` | 7 |
| `2` | 6 |
| `10.34999942779541` | 6 |
| `25` | 4 |
| `100` | 4 |
| `3.4499998092651367` | 4 |
| `18/18/18/2` | 2 |
| `6.899999618530273` | 2 |
| `13.799999237060547` | 2 |
| `11.5` | 2 |
| `5.799999713897705` | 2 |
| `4.5` | 2 |
| `19` | 1 |
| `33` | 1 |

## Strokes (colour, weight)

| Value | Count |
|---|---|
| `#dddfe2 w=1` | 414 |
| `#171719 w=1.9500000476837158` | 180 |
| `#dddfe2 w=mixed` | 176 |
| `#171719 w=1.6500000953674316` | 132 |
| `#0d99ff w=1` | 78 |
| `#dadde1 w=1` | 25 |
| `#ffffff w=1.9500000476837158` | 18 |
| `#171719 w=2.1000001430511475` | 18 |
| `#ffffff w=1.5` | 16 |
| `#0d99ff w=1.5` | 13 |
| `#ffffff w=1.6500000953674316` | 12 |
| `#0d99ff w=1.2000000476837158` | 9 |
| `#dadde1 w=1.149999976158142` | 8 |
| `#8057d5 w=1` | 7 |
| `#0d99ff w=1.399999976158142` | 6 |
| `#8057d5 w=1.5` | 4 |
| `#e7e4de w=1` | 3 |
| `#ffffff w=2` | 2 |
| `#ffffff w=1.125` | 2 |
| `#303136 w=2` | 2 |
| `#dddfe2 w=0.5799999833106995` | 1 |
| `#0d99ff w=2` | 1 |
| `#8057d5 w=2` | 1 |
| `#0d99ff w=4` | 1 |
| `#0d99ff w=3.6465115547180176` | 1 |
| `#0d99ff w=2.381395101547241` | 1 |
| `#8057d5 w=1.2000000476837158` | 1 |
| `#0d99ff w=1.7674418687820435` | 1 |

## Effects / shadows

| Value | Count |
|---|---|
| `{"type":"DROP_SHADOW","color":"#000000@0.12","offset":{"x":0,"y":4},"radius":15,"spread":0}` | 17 |
| `{"type":"DROP_SHADOW","color":"#000000@0.11","offset":{"x":0,"y":4},"radius":12,"spread":0}` | 12 |
| `{"type":"DROP_SHADOW","color":"#000000@0.12","offset":{"x":0,"y":6},"radius":16,"spread":0}` | 4 |
| `{"type":"DROP_SHADOW","color":"#000000@0.05","offset":{"x":0,"y":8},"radius":17,"spread":0}` | 4 |
| `{"type":"DROP_SHADOW","color":"#000000@0.18","offset":{"x":0,"y":3},"radius":8,"spread":0}` | 2 |
| `{"type":"DROP_SHADOW","color":"#000000@0.08","offset":{"x":0,"y":8},"radius":24,"spread":0}` | 2 |
| `{"type":"DROP_SHADOW","color":"#000000@0.12","offset":{"x":0,"y":3.6000001430511475},"radius":9.600000381469727,"spread":0}` | 1 |
| `{"type":"DROP_SHADOW","color":"#080808@0.13","offset":{"x":0,"y":5},"radius":20,"spread":0}` | 1 |
| `{"type":"DROP_SHADOW","color":"#000000@0.08","offset":{"x":0,"y":4},"radius":14,"spread":0}` | 1 |

## Auto-layout gaps

| Value | Count |
|---|---|
| `HORIZONTAL gap=8` | 476 |
| `HORIZONTAL gap=0` | 53 |
| `HORIZONTAL gap=4` | 22 |
| `VERTICAL gap=12` | 13 |
| `HORIZONTAL gap=12` | 12 |
| `VERTICAL gap=2` | 8 |
| `VERTICAL gap=10` | 5 |
| `VERTICAL gap=0` | 5 |
| `VERTICAL gap=6` | 4 |
| `VERTICAL gap=4` | 2 |
| `HORIZONTAL gap=6` | 2 |
| `HORIZONTAL gap=4.639999866485596` | 2 |
| `HORIZONTAL gap=6.960000038146973` | 1 |
| `VERTICAL gap=3.6000001430511475` | 1 |

## Auto-layout padding (top/right/bottom/left)

| Value | Count |
|---|---|
| `0/12/0/12` | 472 |
| `0/0/0/0` | 75 |
| `4/8/4/8` | 16 |
| `6/10/6/10` | 10 |
| `16/20/18/20` | 8 |
| `16/20/20/20` | 5 |
| `12/20/12/20` | 5 |
| `6/12/6/10` | 4 |
| `14/16/14/16` | 4 |
| `12/14/12/14` | 2 |
| `0/6.960000038146973/0/6.960000038146973` | 2 |
| `3/6/3/6` | 2 |
| `8.40000057220459/9.600000381469727/8.40000057220459/9.600000381469727` | 1 |

## Component states (final design-system frame 51:984)

```json
{
  "Button / Primary": {
    "size": "164x44 (design system specimen); radius 10; padding 0 12; gap 8; label Inter Medium 14/20 white",
    "Default": {
      "fill": "#212123"
    },
    "Hover": {
      "fill": "#343437"
    },
    "Pressed": {
      "fill": "#111113"
    },
    "Focus": {
      "fill": "#212123",
      "stroke": "#303136",
      "strokeWeight": 2
    },
    "Disabled": {
      "fill": "#e5e6e9",
      "text": "#717176"
    }
  },
  "Button / Secondary": {
    "size": "164x44; radius 10; label Inter Medium 14/20 #171719",
    "Default": {
      "fill": "#ffffff",
      "stroke": "#dddfe2 1px"
    },
    "Hover": {
      "fill": "#e3e4e6",
      "stroke": "#dddfe2 1px"
    },
    "Pressed": {
      "fill": "#f2f3f4",
      "stroke": "#dddfe2 1px"
    },
    "Focus": {
      "fill": "#ffffff",
      "stroke": "#303136 2px"
    },
    "Disabled": {
      "fill": "#e5e6e9",
      "stroke": "#dddfe2 1px",
      "text": "#717176"
    }
  },
  "File tab": {
    "size": "176x68 in design system (navbar height 68); radius 0; label Inter Medium 18/24",
    "Default": {
      "fill": "#f8f8f9",
      "stroke": "#dddfe2",
      "text": "#717176"
    },
    "Hover": {
      "fill": "#e3e4e6",
      "stroke": "#dddfe2",
      "text": "#717176"
    },
    "Selected": {
      "fill": "#ffffff",
      "stroke": "#dddfe2",
      "text": "#212123"
    }
  },
  "Input / Text field (instances on 51:984)": {
    "Default": {
      "inputFill": "#ffffff",
      "stroke": "#dddfe2"
    },
    "Focus": {
      "stroke": "#0d99ff"
    },
    "Filled": {
      "inputFill": "#ffffff",
      "stroke": "#dddfe2"
    },
    "Error": {
      "stroke": "#8057d5"
    },
    "Disabled": {
      "inputFill": "#f8f8f9",
      "stroke": "#dddfe2",
      "text": "#717176"
    },
    "note": "Component masters 51:1095-51:1115 still carry the earlier warm values (#e7e4de border, radius 9, input height 43, 242 wide); the instances placed on the final design-system frame override them to the cool palette above."
  },
  "Toolbar tools (component masters, earlier palette; instances on final frames may override)": {
    "radius": 11,
    "Pointer/Pan/Zoom": {
      "Default": "no fill",
      "Hover": "#fbfaf7",
      "Active": "#0d99ff"
    },
    "Comment active": "#8057d5",
    "Scribble active": "#0d99ff",
    "Like/Nerd": {
      "Default": "#ffffff stroke #e7e4de",
      "Hover": "#fbfaf7",
      "Active": "#e5f4ff stroke #0d99ff"
    }
  }
}
```

## Layout measurements

- desktopFrame: "1728 x 1117"
- mobileFrame: "390 x 844"
- dashboardFrame: "1440 x 980"
- desktopNavbarHeight: 68
- desktopLeftPanelWidth: 246
- desktopRightPanelWidth: 296
- desktopCenterCanvasWidth: 1186
- homeDesktopFullScrollHeight: 6329
- homeSectionOffsets_in_44_146: {"scroll sequence": 0, "About me": 880, "My homebase": 1325, "Projects by me": 2235, "Playground preview": 3515, "Footer": 4165}
- source: "get_metadata XML of page 44:19"

## Not extracted

- Motion keyframes: get_motion_context returned no animated nodes; animation specs exist only as written notes and prototype transitions (see README).
- Hover/pressed transition durations come from prototype interactions, listed in README.
