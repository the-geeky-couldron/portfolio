# Design

**Idea:** each product owns a colour. The page opens with four colour fields and takes on each one in turn as you scroll. Everything else stays calm.

## Colour
| Token | Value | Use |
|---|---|---|
| ink | `#14233b` | Text, main buttons |
| ink-soft | `#4a5a72` | Secondary text |
| paper | `#f5f8fa` | Base |
| sky | `#d5e6f3` | Quiet buttons, questions section |
| crimson | `#d8203a` | Waypoint, timeline |
| teal | `#0f5a4e` | Stow |
| copper | `#9c3f1b` | Signalbound |
| marigold | `#f6b530` | WallMuse, contact, link underlines |

Use colours as whole regions, not scattered accents. No gradients, hard offset shadows or cream.

## Type
Mona Sans, one self-hosted variable family. Display text is widened (`font-stretch` 110 to 122%); body text is normal width. No small caps-style labels above headings and no monospace decoration.

## Layout
84rem maximum width, left-aligned. Lists sit on open space or a thin rule instead of in cards.

## Motion
GSAP handles scroll and filtering. CSS handles hover, press, menu, questions and the résumé dialog.

- **Opening:** the four fields open upward in about a second. Text is never hidden.
- **Signature moment:** on large screens the products stack with `position: sticky`, and scroll drives each product's own arrival. Native scrolling is untouched. Smaller screens get a normal list.
- **Easing:** `cubic-bezier(0.23, 1, 0.32, 1)` for interface feedback, 140 to 260ms.
- **Reduced motion:** no GSAP movement, no stacking, no transitions.

`STAGE` in `src/gsap.js` and the stage media query in `src/index.css` must match.
