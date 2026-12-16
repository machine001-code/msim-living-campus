# MSIM Art Direction — Editorial Campus

## Goal

Use one coherent visual language across the whole game. The interface should feel like a polished graduate-school planning journal rather than a collage of stock photography, unrelated illustrations, emoji, and default dashboard widgets.

## Visual principles

1. **Editorial, not cartoonish UI chrome.** Character portraits may be expressive, but navigation, campus marks, achievement symbols, and controls remain restrained.
2. **One illustration grammar.** Portraits use flat vector shapes, consistent dark outlines, consistent facial proportions, and the same warm-neutral palette.
3. **No mixed photo styles.** The prototype does not mix stock photos, generated photo assets, anime portraits, and vector avatars.
4. **No emoji iconography.** Navigation, Quest, Achievement, and campus marks use the same inline SVG line-icon set.
5. **Decorative rewards stay cosmetic.** Avatar frames and visual rewards never alter grades, admissions, employment, or graduation scores.

## Palette

| Token | Color | Usage |
|---|---|---|
| Paper | `#F3F0E9` | App background |
| Panel | `#FFFDF8` | Cards and surfaces |
| Ink | `#26322E` | Primary text and illustration outlines |
| Forest | `#355B4A` | Primary accent and actions |
| Clay | `#A96850` | Secondary illustration accent |
| Brass | `#B18A4F` | Awards and highlights |
| Slate | `#5D7584` | Secondary information |
| Line | `#E4DED2` | Borders and dividers |

## Portrait system

- Locally generated SVG only; no remote images.
- Deterministic seed for stable player and NPC identities.
- Curated skin, hair, eye, outfit, and background palettes.
- Partial re-roll controls for hair, face, outfit, accessory, and background.
- Legacy avatar saves migrate to version 2 while preserving unlocked cosmetic frames.
- Same professor, classmate or alumni ID always produces the same portrait.

## Campus and achievement visuals

- Campus cards use consistent geometric line marks selected by campus archetype.
- Achievement categories use the shared SVG line-icon library.
- Quest and campaign cards use the same border, spacing, and status treatment as the rest of the app.
- Achievement frames use the same palette and line weight as portraits.

## Avoid

- Random Unsplash / stock photos mixed with vector characters.
- Different illustration styles for different departments.
- Emoji as navigation or achievement icons.
- Highly saturated rainbow palettes and gradients on portraits.
- Real university logos or branded visual assets without permission.
