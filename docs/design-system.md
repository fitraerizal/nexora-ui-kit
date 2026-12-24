# Design System

NEXORA uses cool academic neutrals, scholarly teal, and restrained cyan, coral, and lavender accents.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#E8F0F3` | `#14252D` |
| `--surface` | `#F7FAFB` | `#1D323B` |
| `--surface-2` | `#DFE9ED` | `#29434D` |
| `--text` | `#20343D` | `#EAF3F5` |
| `--muted` | `#627780` | `#A8BEC5` |
| `--line` | `#CCD9DE` | `#38525C` |
| `--primary` | `#347C83` | `#80C1C5` |
| `--cyan` | `#75AEBB` | `#91C9D2` |
| `--coral` | `#D58F72` | `#E1A184` |
| `--lavender` | `#A7B7D2` | `#AEBED8` |

Tokens are defined in `css/tokens.css`, including radius, easing, shadow, focus, skeleton, and overlay variables. Typography uses Inter with system fallbacks and selected Plus Jakarta Sans headings. Fonts currently load from Google Fonts; self-hosting requires reviewing font licensing.

Use color as reinforcement rather than the only signal, preserve contrast in both themes, and respect reduced motion.
