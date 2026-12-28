# Minds & Ends
## Brand identity and media handoff

**Ancient questions. New minds.**

Version 1.0 | December 28, 2026 | An Ultra-Normal project

This package contains the five original generated image assets and brand direction for the website team. The mission and short pulls below are Justin Neuman's supplied copy, preserved as given. Design and implementation guidance is proposed, not a requirement to modify the current site.

## 1. Brand essence

Minds & Ends should look and read like an independent humanistic research institute, with the editorial sophistication of a literary journal and the openness of an experimental laboratory. It is neither a technology product page nor a generic AI ethics think tank.

The visual proposition is a conversation between ancient human knowledge and new forms of intelligence. Use classical materials in dialogue with contemporary geometric forms: marble, patinated bronze, parchment, dark olive and quietly directional natural light. Give objects room to exist. Avoid robots, glowing brains, generic circuitry, neon, exaggerated technological spectacle and visual suggestions that one mind necessarily dominates another.

The central philosophical distinction is between intelligence and ends: what a capable mind can do is not identical to what it ought to do or who gets to decide.

## 2. Approved supplied copy

**Name:** Minds & Ends

**Tagline:** Ancient questions. New minds.

**Descriptor:** An independent research initiative bringing the humanities into the development of artificial intelligence. An Ultra-Normal project.

**One line:** Minds & Ends asks what the humanities know about minds, care and freedom that the builders of artificial intelligence need to know, and then tests the answers.

### Full mission

For three thousand years the humanities have studied the questions that artificial intelligence has just made urgent: what it means to care for someone, how a mind is formed, when help becomes control, and what a person owes to those who will surpass them. Those questions are now engineering problems, and they are mostly being settled without the people who have thought about them longest. Minds & Ends exists to change that. It turns philosophical and literary accounts of the good into experiments that anyone can run on any model, publishes what the machines do, and says plainly what such experiments can and can't show. Its wager is that safety is the floor and not the goal. An intelligence may be controllable and still be poor company for a human life. The larger task is to learn what would make a mind far greater than ours wish us well, and to keep human beings the authors of their own lives whether or not they remain the most capable minds in the room.

### The principle

Every question gets an experiment.

### Three research sections

- Intelligence
- Freedom
- The Good

### Short pulls for cards and posts

- Safety is the floor, not the goal.
- Whose ethics does your AI practice?
- Being intelligent and knowing what is worth pursuing are different things.
- What would make a mind far greater than ours wish us well?

## 3. Visual identity

### Color palette

| Token | Hex | Recommended role |
| --- | --- | --- |
| Deep forest | `#202B25` | Primary brand color, header, dark feature sections |
| Parchment | `#F1EDE3` | Reading surfaces, light backgrounds, text against forest |
| Aged bronze | `#AB8D59` | Sparing accents, small rules, selected visual details |
| Ink | `#1A1916` | Main text on parchment |

Suggested starter CSS tokens:

```css
:root {
  --me-forest: #202B25;
  --me-parchment: #F1EDE3;
  --me-bronze: #AB8D59;
  --me-ink: #1A1916;
  --me-font-display: "Cormorant Garamond", Georgia, serif;
  --me-font-reading: "Source Serif 4", Georgia, serif;
  --me-font-ui: "Inter", system-ui, sans-serif;
}
```

Use ink on parchment or parchment on forest for long-form text and navigation. Bronze is an accent; do not assume bronze on parchment meets contrast requirements. Verify actual rendered contrast, keyboard focus and hover states.

### Typography

- **Cormorant Garamond:** large editorial headings, hero and featured statements.
- **Source Serif 4:** mission, essays, research notes and reflective prose.
- **Inter:** navigation, labels, tables, experimental protocols and metadata.

Favor comfortable line height, a readable text column around 60–75 characters, and ample margins. Use responsive text sizing. The wordmark artwork is its own design, not necessarily an exact match to the display font.

### Logo

The wordmark has two paths approaching a point, a visual metaphor for minds, trajectories and ends. The two paths do not meet the point, leaving the relationship open.

The supplied artwork is a transparent raster PNG. Put it on parchment or another light background, retain clear space, and preserve its proportions. It is an initial concept, not final production vector artwork. Before locking the identity, create a clean vector master and a standalone simplified mark for favicon, light-on-dark and small-size applications. Do not simply shrink the full wordmark into a favicon.

## 4. Asset manifest

All five image files are the original generated PNGs, copied without modification. They are conceptual illustrations, not documentary photographs of historical artifacts.

| File | Dimensions | Use | Suggested alt text |
| --- | --- | --- | --- |
| `images/logo-wordmark.png` | 2172 × 724 (RGBA) | Primary wordmark on light background | Minds & Ends |
| `images/hero-ancient-questions-new-minds.png` | 1672 × 941 | Homepage hero and wide social imagery | A classical marble head faces an open bronze geometric sculpture in a sunlit gallery. |
| `images/intelligence.png` | 1536 × 1024 | Intelligence research section | An antique armillary sphere and a geometric bronze framework cast shadows across a stone surface. |
| `images/freedom.png` | 1536 × 1024 | Freedom research section | A doorless stone doorway opens onto a distant sunlit landscape. |
| `images/the-good.png` | 1536 × 1024 | The Good research section | An open marble hand rests beside a small living olive sapling. |

The hero is composed with dark negative space at the left for the live headline. Its classical sculpture and open geometric form encounter one another without either claiming priority.

The section imagery serves as a set: Intelligence represents structures of knowledge, Freedom represents the openness of choosing one's ends, and The Good represents care without possession.

## 5. Suggested homepage implementation

1. Quiet masthead: logo, navigation, and a discreet Ultra-Normal attribution.
2. Hero: use the wide photograph with the live HTML heading “Ancient questions. New minds.” and the one-line mission in the left-hand negative space. On narrow screens move the text above or below the picture rather than obscuring the subjects. Use a contrast-preserving overlay if needed.
3. Three section gateways: Intelligence, Freedom, The Good, using the matching landscape images. Keep the card label and link as accessible HTML.
4. A prominent forest-colored typographic section with “Every question gets an experiment.” This is the site's organizing commitment, not a decorative slogan.
5. Questions, active experiments and openly labeled research gaps. Let visitors distinguish protocols, observations, interpretations, and limitations.
6. Full mission, research library and invitation to collaborators. Give long-form reading room.

Avoid repeating the same mission paragraph on every screen. Let the site show intellectual seriousness through the evidence and design, not generic claims of innovation.

## 6. Social and media direction

Use the hero as the foundation for wide sharing cards, and the three section images for topical posts. Generate appropriate crops or derivative layouts for the platform (1200 × 630 for wide sharing, 1080 × 1350 for portrait feed posts, and 1080 × 1920 for stories). These derivative layouts are recommendations, not included files.

Prefer a single supplied short pull, restrained serif type, generous negative space, and a small Minds & Ends signature. Use the project name and actual URL only after the team verifies the deployment domain. Avoid putting the full mission into a social image.

## 7. Production checklist

- Preserve these full-resolution PNG originals in the source asset folder.
- Derive web-optimized AVIF or WebP versions at appropriate responsive widths; do not ship all unoptimized PNGs to every visitor.
- Set explicit image dimensions or aspect ratios to avoid layout shift.
- Use a live HTML hero heading and caption; ensure accessible contrast and readable mobile layouts.
- Confirm the logo reads at the actual navbar size; create the production vector and favicon before final brand lock.
- Use meaningful alt text when imagery conveys content; use an empty alt attribute when an image is purely decorative and redundant with nearby labels.
- Do not disguise generated conceptual art as documentary evidence.
- Keep claims about models' interior lives distinct from observations of model behavior.
- Publish the provided mission verbatim unless Justin approves changes.

