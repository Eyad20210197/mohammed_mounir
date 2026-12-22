# Mohammed Mounir --- Nubian-Inspired Visual Identity

## Arabic-First Digital Memorial & Cultural Archive

**Document type:** Brand and digital product design system\
**Direction:** Balanced Nubian heritage · Arabic-first · Pattern-led ·
Dark Nile\
**Primary use:** Website, interactive biography, music archive,
timeline, and digital memorial

------------------------------------------------------------------------

## 1. Brand foundation

### 1.1 Brand idea

The identity presents Mohammed Mounir's life and work through an
Arabic-first digital archive informed by Nubian visual heritage. It
should feel contemporary, cinematic, culturally grounded, and
human---not like a generic luxury brand or a conventional artist
portfolio.

The visual system combines:

-   The deep, atmospheric character of a night-time Nile setting.
-   Nubian-inspired geometric pattern work, used with restraint and
    cultural care.
-   Warm earth and pottery references through ochre and clay tones.
-   Clear Arabic typography as the primary reading and navigation
    language.
-   Archival photography, music, dates, and documented stories as the
    emotional center.

### 1.2 Brand principles

1.  **Arabic first:** RTL is the default design and content direction.
    English supports the experience rather than defining it.
2.  **Cultural respect:** Patterns and motifs should be based on
    documented references, not generic or invented "ethnic" decoration.
3.  **The person comes first:** Mohammed Mounir's portraits, music,
    life, and historical context remain more prominent than ornamental
    graphics.
4.  **Cinematic, not theatrical:** Use atmosphere, light, scale, and
    movement carefully. Avoid excessive glow, gold borders, and
    decorative effects.
5.  **Editorial clarity:** Long-form biography and historical material
    must remain easy to read.
6.  **Evidence-led storytelling:** Separate documented facts, attributed
    recollections, interpretation, and fan memories.

### 1.3 Suggested brand language

**Arabic title:** محمد منير\
**Arabic supporting line:** حكاية صوت لا يغيب\
**English title:** MOHAMMED MOUNIR\
**English supporting line:** A VOICE THAT NEVER FADES

These are proposed identity lines, not official artist slogans.

------------------------------------------------------------------------

## 2. Color system

The palette is inspired by the Nile, Nubian architecture and pottery,
desert earth, and warm archival paper. The values below are digital
design choices---not claims that they reproduce exact historical
pigments.

### 2.1 Core palette

  -----------------------------------------------------------------------
  Token             Hex               Role              Recommended use
  ----------------- ----------------- ----------------- -----------------
  Nile Night        `#0B1418`         Primary           Main canvas,
                                      background        hero, footer,
                                                        immersive
                                                        sections

  Nile Blue         `#123947`         Secondary surface Cards, section
                                                        panels, selected
                                                        navigation, deep
                                                        overlays

  Desert Ochre      `#D19A54`         Primary accent    Primary actions,
                                                        active states,
                                                        highlights, key
                                                        markers

  Nubian Cream      `#F2E7D6`         Primary light     Headlines, body
                                      text              text on dark
                                                        surfaces, light
                                                        panels

  Clay Red          `#B24D3E`         Restrained accent Small category
                                                        markers, selected
                                                        tags, archival
                                                        details

  Palm Green        `#6F8F7E`         Secondary accent  Supporting
                                                        indicators,
                                                        heritage tags,
                                                        subtle
                                                        illustrations
  -----------------------------------------------------------------------

### 2.2 Functional color tokens

  ---------------------------------------------------------------------------
  Token                       Value                   Usage
  --------------------------- ----------------------- -----------------------
  `color.bg.primary`          `#0B1418`               Global dark background

  `color.bg.surface`          `#123947`               Elevated dark surface

  `color.bg.surface-subtle`   `#10252C`               Quiet card or panel
                                                      background

  `color.text.primary`        `#F2E7D6`               Primary text on dark

  `color.text.secondary`      `#C9C0B2`               Secondary text on dark

  `color.text.muted`          `#9DADA9`               Metadata and quiet
                                                      labels

  `color.accent.primary`      `#D19A54`               Primary accent and CTA

  `color.accent.clay`         `#B24D3E`               Limited cultural accent

  `color.accent.palm`         `#6F8F7E`               Secondary cultural
                                                      accent

  `color.border.subtle`       `#36515A`               Dividers and card
                                                      borders

  `color.focus`               `#F2E7D6`               Keyboard focus ring
  ---------------------------------------------------------------------------

### 2.3 Color distribution

Use the palette as a guide rather than a rigid requirement:

-   **60% Nile Night:** dominant background and negative space.
-   **18% Nile Blue:** cards, panels, and section surfaces.
-   **12% Nubian Cream:** text and occasional light archival surfaces.
-   **6% Desert Ochre:** primary accent and interactive emphasis.
-   **2% Clay Red:** limited accent.
-   **2% Palm Green:** limited accent.

The interface should remain dark overall. Cream and ochre provide
contrast; clay and green should be used sparingly.

### 2.4 Color behavior

-   Use Nubian Cream for normal body text on Nile Night and Nile Blue.
-   Use Desert Ochre for short labels, icons, active states, and primary
    buttons.
-   Do not use Clay Red or Palm Green for long paragraphs on dark
    backgrounds without checking contrast.
-   Avoid placing all accent colors in the same component.
-   Do not use metallic gradients as a substitute for a coherent
    palette.
-   Reserve light cream backgrounds for selected archival chapters,
    quotations, or document-like content---not every section.

### 2.5 Accessibility

Target WCAG 2.2 AA contrast:

-   At least **4.5:1** for normal text.
-   At least **3:1** for large text and meaningful interface graphics.
-   Provide visible keyboard focus.
-   Never communicate status through color alone.
-   Re-check every foreground/background pairing in the actual
    implementation. Palette membership alone does not guarantee
    accessibility.

------------------------------------------------------------------------

## 3. Typography system

Arabic is the primary language. The type system must be designed and
tested in RTL rather than mirrored as an afterthought.

### 3.1 Font families

  -----------------------------------------------------------------------
  Role              Font              Weights           Use
  ----------------- ----------------- ----------------- -----------------
  Arabic display    Alexandria        Bold 700,         Hero title,
                                      SemiBold 600      chapter titles,
                                                        major headings

  Arabic interface  IBM Plex Sans     Regular 400,      Paragraphs,
  and body          Arabic            Medium 500,       navigation,
                                      SemiBold 600      buttons, labels,
                                                        metadata

  English display   Cormorant         Medium 500,       English editorial
                    Garamond          SemiBold 600      headings and
                                                        selected
                                                        quotations

  English interface IBM Plex Sans     Regular 400,      English body,
  and body                            Medium 500,       controls,
                                      SemiBold 600      metadata
  -----------------------------------------------------------------------

Use no more than these four font families. The Arabic system is
Alexandria + IBM Plex Sans Arabic; the English system is Cormorant
Garamond + IBM Plex Sans.

### 3.2 Font loading

Recommended font loading approach:

-   Self-host licensed font files where practical, or use trusted
    official font distribution sources.
-   Load only the weights actually used.
-   Use `font-display: swap`.
-   Define Arabic and Latin font stacks explicitly.
-   Test Arabic shaping, punctuation, numerals, mixed-language strings,
    and fallback behavior.
-   Confirm the selected font files and licenses before production.

Example CSS:

``` css
@font-face {
  font-family: "Alexandria";
  src: url("/fonts/alexandria-bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "IBM Plex Sans Arabic";
  src: url("/fonts/ibm-plex-sans-arabic-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-ar-display: "Alexandria", sans-serif;
  --font-ar-ui: "IBM Plex Sans Arabic", sans-serif;
  --font-en-display: "Cormorant Garamond", serif;
  --font-en-ui: "IBM Plex Sans", sans-serif;
}
```

### 3.3 Arabic type scale

The following values are the desktop starting scale. Use responsive
scaling for smaller screens.

  Style          Size / line height   Weight Example use
  ------------ -------------------- -------- -------------------------------------
  Display                80 / 92 px      700 Oversized hero title
  H1                     64 / 72 px      700 Main page or chapter title
  H2                     40 / 48 px      600 Section heading
  H3                     28 / 36 px      600 Subsection heading
  H4                     20 / 28 px      500 Card or component heading
  Body large             18 / 32 px      400 Introductory biography
  Body                   16 / 28 px      400 Long-form reading
  Small                  14 / 22 px      400 Captions and supporting information
  Eyebrow                12 / 18 px      500 Chapter labels and metadata

### 3.4 English type scale

  Style       Size / line height   Weight Example use
  --------- -------------------- -------- -----------------------
  Display             88 / 92 px      500 English hero title
  H1                  64 / 72 px      500 Editorial page title
  H2                  40 / 48 px      500 Section title
  H3                  28 / 36 px      600 Subsection title
  Body                16 / 26 px      400 Paragraphs
  Small               14 / 22 px      400 Captions and metadata
  Eyebrow             11 / 16 px      500 Uppercase labels

### 3.5 Typography rules

-   Arabic is the default language and direction: `lang="ar"` and
    `dir="rtl"`.
-   English passages should use `lang="en"` and `dir="ltr"`.
-   Do not apply letter spacing to connected Arabic body text.
-   English uppercase labels may use modest tracking.
-   Use Arabic-appropriate punctuation and ensure punctuation appears on
    the correct side in mixed-direction text.
-   Keep Arabic paragraphs around 55--85 characters per line where
    possible.
-   Use a generous line height for long Arabic reading.
-   Avoid setting Arabic body text in Alexandria Bold.
-   Use Cormorant Garamond selectively; it is an editorial accent, not
    the default interface font.
-   Test the actual typefaces at mobile sizes before finalizing the
    scale.

------------------------------------------------------------------------

## 4. Nubian-inspired pattern language

Patterns are the main cultural graphic element in this direction. They
should be treated as a designed system, not as wallpaper.

### 4.1 Pattern vocabulary

Create a small library of original SVG patterns informed by documented
Nubian decorative references:

1.  **Triangle band:** repeated triangles and alternating direction.
2.  **Diamond band:** interlocking diamonds and nested geometric shapes.
3.  **Linear band:** parallel lines with small geometric interruptions.
4.  **Radial motif:** a symmetrical floral or star-like geometric
    composition.
5.  **Corner motif:** compact geometric ornament for image corners and
    cards.

### 4.2 Pattern construction

-   Build patterns on a consistent grid.
-   Use simple geometry with repeatable proportions.
-   Prefer clean vector paths and consistent stroke widths.
-   Use a limited palette: Desert Ochre, Palm Green, Clay Red, and
    Nubian Cream.
-   Keep the pattern legible at small sizes.
-   Create horizontal, vertical, and corner variants.
-   Avoid copying a specific community's sacred, protective, or
    ceremonial motif without understanding its meaning and obtaining
    appropriate permission or attribution.

### 4.3 Pattern usage

  -----------------------------------------------------------------------
  Component                           Pattern treatment
  ----------------------------------- -----------------------------------
  Section divider                     Thin repeating geometric band

  Timeline                            Small geometric markers or a quiet
                                      vertical motif

  Album or archive card               Narrow patterned edge or corner
                                      detail

  Chapter opening                     Larger pattern with low visual
                                      density

  Footer                              One continuous, restrained
                                      geometric strip

  Buttons                             No full pattern fill; use a tiny
                                      optional motif only if it does not
                                      compete with the label
  -----------------------------------------------------------------------

### 4.4 Pattern intensity

-   Hero: very subtle, behind the content.
-   Main content: mostly plain surfaces.
-   Chapter transitions: medium emphasis.
-   Archival or cultural chapters: stronger, but still secondary to
    photography and text.
-   Never place a dense pattern behind long paragraphs.

### 4.5 SVG implementation guidance

Store reusable pattern assets in a dedicated directory, for example:

``` text
public/
  patterns/
    nubian-triangle-band.svg
    nubian-diamond-band.svg
    nubian-linear-band.svg
    nubian-radial-motif.svg
    nubian-corner-motif.svg
```

Use SVG for crisp scaling, small file size, and easy color control.
Prefer `currentColor` or CSS variables where practical.

------------------------------------------------------------------------

## 5. Supporting visual elements

### 5.1 Shape vocabulary

-   Architectural arches: image frames, chapter portals, or selected
    portrait compositions.
-   Horizontal geometric bands: section dividers and transitions.
-   Soft organic curves: subtle references to the Nile and movement.
-   Rectangular editorial frames: archive documents, dates, and
    photographs.
-   Circular forms: vinyl records, sound visualizations, and selected
    album imagery.

Do not combine every shape in every section. Each chapter should have
one dominant visual device.

### 5.2 Photography

Photography is the primary emotional asset.

Use:

-   The serious portrait for reflective or historically weighty moments.
-   The smiling portrait for human warmth, connection, and celebratory
    moments.
-   Authentic archival photographs for dates, locations, performances,
    and biographical claims.
-   Concert imagery for music and audience chapters.
-   Nubian landscape and architecture for the roots chapter.

Image treatment:

-   Preserve natural skin tones.
-   Avoid excessive sepia filters.
-   Use subtle grain only on archival material.
-   Keep portrait edges clean.
-   Do not place decorative patterns over faces.
-   Preserve the original aspect ratio unless a crop is intentional.
-   On mobile, define a separate crop or focal position rather than
    relying on a desktop crop.

### 5.3 Image framing

-   Main hero portraits: transparent PNG/WebP cutouts where the alpha
    channel is real and verified.
-   Archival photographs: rectangular frames with restrained borders.
-   Chapter imagery: use consistent aspect ratios within a content
    group.
-   Avoid rounding every photograph; use square or lightly rounded
    editorial framing for archival content.

### 5.4 Texture and lighting

-   Use low-opacity grain on selected dark surfaces.
-   Use soft, directional lighting in the hero.
-   Keep glow effects subtle and localized.
-   Avoid fake metallic textures and excessive glassmorphism.
-   Maintain sufficient contrast behind all text.

------------------------------------------------------------------------

## 6. Icon system

Use a consistent thin-line icon style. Icons should support navigation
and comprehension, not become decorative illustrations.

### 6.1 Icon categories

  Category           Suggested symbol
  ------------------ --------------------------
  Songs              Music note or waveform
  Albums             Record or disc
  Biography          Open book
  Timeline           Connected nodes or clock
  Places             Map pin
  Films and acting   Clapperboard
  Archive            Archive box
  Photography        Image frame
  Audience           Group of people
  Quotations         Quotation marks
  Legacy             Laurel or star
  Language           Globe or language glyph
  Play               Triangle
  Pause              Two vertical bars
  Search             Magnifying glass
  Menu               Three horizontal lines
  Close              X

### 6.2 Icon specifications

-   Use one consistent icon family, preferably Lucide or an equivalent
    line-icon set.
-   Default stroke width: 1.75--2 px.
-   Standard sizes: 16, 20, 24, and 32 px.
-   Use Desert Ochre for active or emphasized icons.
-   Use Nubian Cream for icons on dark surfaces.
-   Use muted text color for inactive icons.
-   Pair important icons with visible labels.
-   Do not use emoji as interface icons.
-   Do not mix filled, outlined, and hand-drawn icon styles in the same
    navigation system.

------------------------------------------------------------------------

## 7. Layout and spacing

### 7.1 Direction and grid

-   Default document direction: RTL.
-   Default text alignment: right for Arabic.
-   English-only sections may use LTR alignment.
-   Use logical CSS properties (`margin-inline`, `padding-inline`,
    `inset-inline`) rather than hard-coded left/right values.
-   Use a responsive 12-column desktop grid, 8-column tablet grid, and
    4-column mobile grid.

### 7.2 Spacing scale

Use a 4 px base unit:

  Token          Value
  ------------ -------
  `space.1`       4 px
  `space.2`       8 px
  `space.3`      12 px
  `space.4`      16 px
  `space.5`      20 px
  `space.6`      24 px
  `space.8`      32 px
  `space.10`     40 px
  `space.12`     48 px
  `space.16`     64 px
  `space.20`     80 px
  `space.24`     96 px

### 7.3 Radius and borders

  Token              Value Use
  --------------- -------- -----------------------------
  `radius.sm`         8 px Small controls and tags
  `radius.md`        12 px Cards and inputs
  `radius.lg`        20 px Feature panels
  `radius.xl`        28 px Large immersive surfaces
  `radius.full`     999 px Pills and circular controls

Use subtle borders in `#36515A`. Avoid heavy outlines around every
component.

### 7.4 Content width

-   Long-form reading: 640--760 px.
-   Standard content: 1120--1280 px.
-   Wide editorial and timeline sections: up to 1440 px.
-   Hero: full viewport width, with safe content margins.
-   Mobile: 20--24 px horizontal padding.

------------------------------------------------------------------------

## 8. Component styling

### 8.1 Navigation

-   Dark transparent or solid Nile Night background.
-   Arabic labels first.
-   Active state uses Desert Ochre.
-   Use a restrained geometric indicator rather than a large filled tab.
-   On mobile, use a compact menu with clear RTL behavior.
-   Keep language switching accessible and visible.

### 8.2 Buttons

**Primary button** - Background: Desert Ochre `#D19A54`. - Text: Nile
Night `#0B1418`. - Font: IBM Plex Sans Arabic Medium. - Radius: 12 px. -
Height: 48--56 px. - Hover: slightly brighter ochre. - Focus: visible
cream outline.

**Secondary button** - Transparent or Nile Blue background. - Border:
subtle cream or muted blue. - Text: Nubian Cream. - Hover: slightly
lighter surface.

**Text action** - No filled background. - Use cream text and an ochre
arrow or underline. - Preserve clear hover and focus states.

### 8.3 Cards

-   Surface: Nile Blue or `#10252C`.
-   Border: 1 px subtle border.
-   Radius: 12--20 px.
-   Padding: 20--28 px.
-   Heading: Alexandria SemiBold.
-   Body: IBM Plex Sans Arabic.
-   Pattern: optional narrow edge or corner motif.
-   Hover: slight elevation or border-color change; avoid large scale
    transformations.

### 8.4 Chapter cards

-   Include chapter number, Arabic title, concise description, and one
    visual.
-   Use a narrow geometric pattern strip.
-   Use Desert Ochre for the chapter marker.
-   Keep the image or portrait more prominent than the decoration.

### 8.5 Tags and category chips

-   Use small pill shapes.
-   Use muted Nile Blue surfaces.
-   Use cream text.
-   Use Clay Red or Palm Green only to distinguish selected categories.
-   Do not rely on color alone to communicate category.

### 8.6 Inputs and search

-   Dark surface with clear border.
-   Arabic placeholder and RTL input direction by default.
-   Visible label; do not rely on placeholder text alone.
-   Clear focus state.
-   Search icon should be positioned according to RTL layout.

### 8.7 Timeline

-   Use a thin line in muted blue or cream.
-   Use ochre nodes for major milestones.
-   Display dates clearly.
-   Alternate layout only if it remains readable in RTL.
-   On mobile, use a single vertical timeline.
-   Clearly distinguish confirmed dates from approximate or disputed
    dates.

### 8.8 Audio player

-   Use a dark surface and a clear progress bar.
-   Play/pause control must be recognizable.
-   Use Desert Ochre for progress and active playback.
-   Display track title, artist, album, and duration where available.
-   Never autoplay audio.
-   Provide keyboard controls and accessible labels.
-   Use licensed audio, official embeds, or links to authorized
    listening services.

------------------------------------------------------------------------

## 9. Motion and interaction

Motion should feel atmospheric and deliberate.

### 9.1 Motion principles

-   Use slow, subtle background movement.
-   Use short transitions for controls.
-   Use scroll-based reveals sparingly.
-   Avoid constant movement behind reading content.
-   Respect `prefers-reduced-motion`.
-   Never make essential information available only through animation.

### 9.2 Suggested motion tokens

  Token                      Duration Use
  -------------------- -------------- --------------------------
  `motion.fast`                150 ms Hover and focus
  `motion.normal`              250 ms Buttons and cards
  `motion.slow`                450 ms Section transitions
  `motion.cinematic`     800--1200 ms Hero and chapter reveals

Use ease-out for entrances and a restrained ease-in-out for state
transitions.

### 9.3 Hero interaction

-   Keep the portrait as the focal point.
-   Use the serious and smiling portraits as distinct emotional moments,
    not a novelty toggle.
-   Add a subtle parallax response to pointer movement.
-   Use low-density particles or a soft atmospheric light treatment.
-   A vinyl or waveform element may provide a music reference.
-   Keep the main Arabic title readable at every viewport.
-   Do not autoplay music.

------------------------------------------------------------------------

## 10. Website application

The identity is intended for a life-story experience, not a standard
portfolio grid.

Suggested chapter structure:

1.  **البداية --- The Beginning:** hero, introduction, and identity.
2.  **الجذور --- The Roots:** Nubian heritage, Aswan, family history,
    and documented context.
3.  **الرحلة --- The Journey:** education, early career, challenges, and
    turning points.
4.  **الموسيقى --- The Music:** albums, songs, collaborations, and
    performances.
5.  **السينما --- Beyond the Stage:** acting, films, and screen
    appearances.
6.  **الأثر --- The Legacy:** influence, cultural contribution, and
    audience memories.

Each chapter should use the same design tokens while allowing its
photography and pattern intensity to change.

### 10.1 Hero

-   Full-screen dark Nile background.
-   Arabic name as the dominant heading.
-   English title as a secondary editorial element.
-   Portrait positioned with mobile-safe margins.
-   Optional 3D or audio-reactive environment.
-   Clear scroll cue and accessible navigation.

### 10.2 Roots chapter

-   Use geometric patterns with stronger visibility here.
-   Include authentic Nubian photography and carefully sourced
    historical material.
-   Use maps and location context where useful.
-   Avoid treating Nubian heritage as decoration alone.

### 10.3 Music archive

-   Organize by album, year, and theme.
-   Use album artwork only when rights permit.
-   Provide clear track metadata.
-   Link to official listening sources or licensed playback.

### 10.4 Timeline

-   Chronological milestones.
-   Images and documents attached to specific events.
-   Sources for historical claims.
-   Clear distinction between confirmed facts and recollections.

### 10.5 Legacy

-   Warm cream surfaces may appear selectively.
-   Use portraits, quotations, and audience memories.
-   Attribute quotations and submitted memories.
-   Moderate user-generated content before publication.

------------------------------------------------------------------------

## 11. Responsive behavior

### Desktop

-   Full immersive hero.
-   Wider editorial layouts.
-   More visible geometric pattern work.
-   Optional 3D environment where performance allows.

### Tablet

-   Reduce hero title size.
-   Simplify multi-column content.
-   Reduce decorative pattern density.
-   Keep controls comfortably touchable.

### Mobile

-   Arabic-first RTL remains the default.
-   Use a single-column reading flow.
-   Set portrait focal points deliberately.
-   Avoid relying on hover.
-   Keep body text at a comfortable readable size.
-   Use a compact navigation pattern.
-   Disable or simplify expensive 3D effects when necessary.
-   Ensure the portrait remains visible and is not cropped by the safe
    area.

------------------------------------------------------------------------

## 12. Accessibility and content integrity

-   Meet WCAG 2.2 AA contrast requirements.
-   Support keyboard navigation.
-   Provide descriptive alternative text for meaningful images.
-   Use empty alt text for purely decorative patterns.
-   Respect reduced-motion preferences.
-   Do not autoplay audio or video with sound.
-   Ensure controls have accessible names.
-   Use semantic headings in a logical hierarchy.
-   Provide transcripts or text alternatives for audio where possible.
-   Verify biographical facts with reliable sources.
-   Attribute archival photographs, quotations, lyrics, and documents.
-   Confirm rights before publishing music, film clips, photographs, or
    lyrics.
-   Label oral histories and fan memories as recollections rather than
    independently verified facts.

------------------------------------------------------------------------

## 13. Design tokens --- starter CSS

``` css
:root {
  /* Colors */
  --color-bg-primary: #0B1418;
  --color-bg-surface: #123947;
  --color-bg-surface-subtle: #10252C;

  --color-text-primary: #F2E7D6;
  --color-text-secondary: #C9C0B2;
  --color-text-muted: #9DADA9;

  --color-accent-primary: #D19A54;
  --color-accent-clay: #B24D3E;
  --color-accent-palm: #6F8F7E;

  --color-border-subtle: #36515A;
  --color-focus: #F2E7D6;

  /* Typography */
  --font-ar-display: "Alexandria", sans-serif;
  --font-ar-ui: "IBM Plex Sans Arabic", sans-serif;
  --font-en-display: "Cormorant Garamond", serif;
  --font-en-ui: "IBM Plex Sans", sans-serif;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* Radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-full: 999px;

  /* Motion */
  --motion-fast: 150ms;
  --motion-normal: 250ms;
  --motion-slow: 450ms;
  --motion-cinematic: 1000ms;
}

html {
  background: var(--color-bg-primary);
}

body {
  color: var(--color-text-primary);
  font-family: var(--font-ar-ui);
}

:lang(ar) {
  font-family: var(--font-ar-ui);
  line-height: 1.75;
}

:lang(en) {
  font-family: var(--font-en-ui);
  line-height: 1.65;
}

:lang(en) h1,
:lang(en) h2,
:lang(en) h3 {
  font-family: var(--font-en-display);
}
```

------------------------------------------------------------------------

## 14. Asset and implementation structure

Suggested project organization:

``` text
public/
  fonts/
    alexandria/
    ibm-plex-sans-arabic/
    ibm-plex-sans/
    cormorant-garamond/

  patterns/
    nubian-triangle-band.svg
    nubian-diamond-band.svg
    nubian-linear-band.svg
    nubian-radial-motif.svg
    nubian-corner-motif.svg

  icons/
    music.svg
    album.svg
    biography.svg
    timeline.svg
    location.svg
    cinema.svg
    archive.svg
    gallery.svg
    audience.svg
    legacy.svg

  images/
    portraits/
    archive/
    concerts/
    nubia/
    cinema/
```

Keep original image assets separate from optimized web derivatives.
Store source attribution, license, creator, and usage permissions
alongside archival media.

------------------------------------------------------------------------

## 15. Final design checklist

### Identity

-   [ ] Arabic is the default language and RTL is implemented correctly.
-   [ ] Nubian heritage is balanced rather than ornamental.
-   [ ] The dark Nile palette is applied consistently.
-   [ ] Cultural patterns are based on documented references.

### Typography

-   [ ] Alexandria is used for Arabic display.
-   [ ] IBM Plex Sans Arabic is used for Arabic body and UI.
-   [ ] Cormorant Garamond is used selectively for English display.
-   [ ] IBM Plex Sans is used for English body and UI.
-   [ ] Arabic shaping, punctuation, and mobile readability are tested.

### Components

-   [ ] Buttons, cards, navigation, tags, and inputs use shared tokens.
-   [ ] Icons share one consistent line style.
-   [ ] Pattern use is restrained and consistent.
-   [ ] Focus, hover, active, and disabled states are defined.

### Experience

-   [ ] Portraits have real transparent backgrounds where transparency
    is required.
-   [ ] Desktop and mobile crops are art-directed.
-   [ ] Motion respects reduced-motion settings.
-   [ ] Audio never autoplays.
-   [ ] Historical claims and archival assets are attributed and
    verified.

------------------------------------------------------------------------

## 16. Identity summary

**Direction:** Balanced Nubian heritage, Arabic-first, pattern-led, dark
Nile.

**Core colors:** Nile Night `#0B1418`, Nile Blue `#123947`, Desert Ochre
`#D19A54`, Nubian Cream `#F2E7D6`, Clay Red `#B24D3E`, Palm Green
`#6F8F7E`.

**Arabic typography:** Alexandria for display; IBM Plex Sans Arabic for
body and UI.

**English typography:** Cormorant Garamond for editorial display; IBM
Plex Sans for body and UI.

**Graphic language:** Nubian-inspired geometric bands, diamonds,
triangles, radial motifs, and restrained architectural references.

**Interface language:** Dark editorial surfaces, warm readable text,
copper actions, subtle borders, consistent line icons, and purposeful
motion.

**Experience principle:** The design should help visitors discover
Mohammed Mounir's life, music, roots, and cultural impact. The visual
identity supports that story; it must never overpower it.
