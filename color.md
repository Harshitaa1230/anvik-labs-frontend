# Color System — Radiant Orange

## 1. Overview

A focused color system built around a vivid orange accent, soft neutral surfaces, and charcoal tones. The palette should feel warm, confident, minimal, and consistent across the interface.

## 2. Color palette

| Token | Color name | Hex | Intended use |
|---|---|---|---|
| `color-accent` | Radiant Orange | `#FF4F18` | Primary actions, active states, highlights, and key indicators |
| `color-background` | Soft White | `#FDFDFD` | Main page and application background |
| `color-surface` | Fog Gray | `#F2F4F7` | Cards, panels, input backgrounds, and grouped content |
| `color-text-primary` | Coal Black | `#141517` | Primary text, icons, and high-emphasis labels |
| `color-text-secondary` | Subtext Gray | `#5A5A5A` | Descriptions, helper text, metadata, and secondary labels |

## 3. Color usage rules

### Background
- Use Soft White (`#FDFDFD`) as the default page and application background.
- Keep large content areas light and neutral.

### Cards and surfaces
- Use Fog Gray (`#F2F4F7`) for cards, panels, grouped content, and secondary containers.
- Use white surfaces where a card needs to stand apart from a Fog Gray section.
- Avoid introducing unnecessary surface colors.

### Header
- Use Coal Black (`#141517`) as the primary header background.
- Use a light foreground color for header text and icons to maintain contrast.
- Use Radiant Orange for the active navigation indicator or a key header action.

### Accent
- Use Radiant Orange (`#FF4F18`) for primary buttons, selected navigation indicators, important links, badges, and key data points.
- Apply orange selectively so important actions and information remain easy to identify.
- Avoid using orange as the default background for every section.

### Text colors
- Use Coal Black (`#141517`) for primary text and important labels.
- Use Subtext Gray (`#5A5A5A`) for supporting information on light backgrounds.
- Do not use Subtext Gray for information that requires strong emphasis.
- Check text and background combinations for sufficient contrast.

## 4. Component color specifications

### Header
- Background: Coal Black (`#141517`).
- Foreground text and icons: light neutral, such as `#FDFDFD`.
- Active state: Radiant Orange (`#FF4F18`).

### Cards
- Background: Fog Gray (`#F2F4F7`).
- Primary content: Coal Black (`#141517`).
- Supporting content: Subtext Gray (`#5A5A5A`).

### Primary button
- Background: Radiant Orange (`#FF4F18`).
- Label: white (`#FFFFFF`) only when the contrast is sufficient; otherwise use Coal Black (`#141517`).
- Hover, pressed, focus, and disabled states should remain visually distinguishable.

### Secondary button
- Background: Fog Gray (`#F2F4F7`) or transparent.
- Label and icon: Coal Black (`#141517`).
- Use a subtle border when needed.

### Inputs
- Background: Fog Gray (`#F2F4F7`) or Soft White (`#FDFDFD`).
- Entered text: Coal Black (`#141517`).
- Placeholder and helper text: Subtext Gray (`#5A5A5A`).
- Focus indicator: Radiant Orange (`#FF4F18`).

### Badges and tags
- Use Radiant Orange for selected or high-priority tags.
- Use Fog Gray for neutral tags.
- Keep status and selection understandable without relying on color alone.

## 5. Suggested CSS variables

```css
:root {
  --color-accent: #FF4F18;
  --color-background: #FDFDFD;
  --color-surface: #F2F4F7;
  --color-text-primary: #141517;
  --color-text-secondary: #5A5A5A;
}
```

## 6. Use cases

1. **SaaS dashboards:** Use a Coal Black header, Fog Gray cards for metrics and modules, and Radiant Orange for primary actions or selected data.
2. **Productivity and management tools:** Use Soft White backgrounds and Fog Gray surfaces to distinguish tasks, lists, filters, and detail panels.
3. **AI and data products:** Use Radiant Orange to highlight important insights, active processes, and key actions. Keep information areas on light neutral surfaces.
4. **Marketing and landing pages:** Use Soft White as the main background, Coal Black for high-emphasis content, Fog Gray for grouped sections, and Radiant Orange for calls to action.
5. **Admin and internal tools:** Use the neutral palette for panels and forms, with orange reserved for important actions and active states.

### Example page color mapping

- **Global header:** Coal Black (`#141517`) with light text and an orange active state.
- **Main canvas:** Soft White (`#FDFDFD`).
- **Content cards:** Fog Gray (`#F2F4F7`).
- **Primary content and icons:** Coal Black (`#141517`).
- **Supporting content:** Subtext Gray (`#5A5A5A`).
- **Primary action:** Radiant Orange (`#FF4F18`).

## 7. Accessibility and contrast

- Check foreground/background contrast for every text, icon, and interactive component.
- Do not assume white text is sufficiently legible on Radiant Orange; validate the contrast and use Coal Black text if needed.
- Do not use color as the only way to communicate status, selection, or errors.
- Provide visible focus indicators using a clearly distinguishable treatment.
- Ensure disabled, hover, active, and focus states remain distinguishable.

## 8. Color guardrails

### Do
- Keep the palette consistent across all screens.
- Use Radiant Orange as a purposeful accent.
- Use Fog Gray to distinguish cards and grouped content.
- Use Coal Black for primary content and the header.
- Use Subtext Gray for secondary information.
- Check color contrast across all component states.

### Don't
- Add unrelated accent colors or unnecessary gradients.
- Use orange as a large background for every section.
- Use Subtext Gray for critical information.
- Rely on color alone to communicate status or interaction.
- Introduce new semantic colors without defining their tokens and intended use.

---

**Implementation note:** Treat the hex values and color tokens in this file as the source of truth. If a new semantic color is required, define its token, contrast requirements, and intended use before introducing it into the interface.
