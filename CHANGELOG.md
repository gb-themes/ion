# Changelog

Notable changes to Ion. Versions follow [semantic versioning](https://semver.org/); below 1.0, a minor version may include breaking changes, marked **Breaking**.

## 0.3.0

- New Components page: every Ion block and Bootstrap 6 element, live, with code to copy and a motion example for each
- New Developer guide: 16 steps from download to going live
- New pages: newsletter, blog page 2, RSS feed; every link in the demo now leads somewhere
- Home page: hero with live member counts and activity, this week's events, latest discussions, blog cards
- Motion on every page: blocks rise in on arrival; shared classes `gb-rise`, `gb-stagger`, `gb-zoom`, `gb-pulse`, `gb-grow-x`; picking a colour preset replays the load animation
- "On this page" menus stay in view and mark the section being read
- Field prefixes and suffixes (€, https://, @, kg) sit inside the field
- Demo notice in the corner (`<html data-gb-demo>`; remove the attribute on a real site)
- Legal pages, team, events and contact pages; euros and German number format by default
- New hand-drawn logo mark, favicon and app icon
- Contrast fixes for warning text, notice links, search highlights and progress bars
- Release zips can rebuild their own pages
- **Breaking:** `typography.html`, `blocks.html` and `states.html` are removed; their content is on `components.html` (`#type`, `#boxes`, `#presets`, `#states`)
- **Breaking:** the unused `assets/images/ion-logo.svg` and `assets/images/members/member-*.svg` drawings are removed (the pages use the photo portraits and the inline mark)

## 0.2.2

- Motion: reading bar, button and picture motion, staggered reveals; off for people who ask for less

## 0.2.1

- Favicons, search and sharing tags
- Colour-mode switch moved to a strip on the right edge
- Theme-neutral CSS moved into the shared `gb-base.css`

## 0.1.0

- First release
