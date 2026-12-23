# Design

**Idea:** a dark field of dots that answers to the visitor. It gathers around the pointer, stays clear of text and takes on the colour of whichever product is open.

## Colour
| Token | Value | Use |
|---|---|---|
| bg | `#0a0d11` | Page |
| raised, raised-2 | `#161b22`, `#222933` | Entries, controls |
| text, soft | `#f1f4f6`, `#a9b3be` | Text, secondary text |
| marigold | `#f6b530` | WallMuse, focus, links, contact |
| crimson, teal, copper | `#d8203a`, `#0f5a4e`, `#9c3f1b` | Waypoint, Stow, Signalbound |

Product colours fill whole panels. No glows, gradients or decorative labels above headings.

## Type
Mona Sans, one self-hosted variable family. Headings are widened, body text is normal width.

## Product screens
Always shown whole. Never crop a screen to fill a shape.

## Motion
| Part | File |
|---|---|
| Site-wide dot field | `src/lib/field.js` |
| Dot shapes: map, transfer, voice, poster | `src/lib/scenes.js`, `src/components/DotScene.jsx` |
| Page transition made of dots | `src/lib/router.jsx` |
| Magnetic buttons, tilting screens, scroll entrances | `src/lib/effects.js` |

- The field is a dot matrix: an even 10px grid of small round dots that grow and brighten near the pointer. Never lines or dashes.
- Dots fade behind text. New text elements must match `QUIET` in `field.js`.
- Every project has its own card colour (`.field-<id>` in `src/index.css`) and dot picture. Company work keeps the colour but shows a lock and no code.
- Explore pages use only facts, figures and code from the public repository. A demo says so when any of its content is made up.
- Each work case study has its own scene and colour. Result figures use a hundred dots, one per percent, and only for figures that are a share.
- Navigation can be interrupted, and the last click wins.
- Tilt and magnetism need a mouse. On touch screens the field follows the finger, or drifts by itself.
- The field drops to half rate when nobody is interacting, and stops in background tabs.
- The header has a pause button, and the choice is remembered. Reduced motion starts paused.
