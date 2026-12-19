# Changelog

Notable changes to Ion. Versions follow [semantic versioning](https://semver.org/); below 1.0, a minor version may include breaking changes, marked **Breaking**.

## 0.3.8

- README: points to Ion Admin, the admin theme in the same look

## 0.3.7

- Components: five example blocks without a title are plain `div`s instead of `section`s, which clears the HTML checker's "Section lacks heading" warnings

## 0.3.6

- Components: the hidden loading skeleton no longer repeats `aria-hidden`

## 0.3.5

- Carousel dots sit 12px apart, which gives each one the room a touch target needs

## 0.3.4

- The home page's intro no longer names an audience (clubs, neighbourhoods, forums): what you build with Ion is up to you

## 0.3.3

- Blocks no longer fade as they scroll into view, they only rise into place: half-faded text at the bottom of the screen failed the colour contrast check

### Benchmarks

Lighthouse through PageSpeed Insights on the live demo's home page (https://gb-themes.github.io/ion/), 13 December 2026, after this release:

| Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 | 1.8 s | 0.031 | 0 ms |
| Desktop | 100 | 100 (97 in 0.3.2) | 100 | 100 | 0.4 s | 0.003 | 0 ms |

No accessibility, best-practice or SEO check fails any more. The App and Components pages already scored 100 in those three categories in 0.3.2 and were not measured again.

## 0.3.2

Fixes for what the 0.3.1 benchmarks found.

- Headings no longer skip a level: the footer's group titles and the Events list are second-level headings (nine pages failed the W3C HTML check), and the Components card and menu examples use fitting levels
- The Components page's toast example works in the download and the live demo again: packaging had turned its script import into an invalid address, which logged a console error
- Card pictures keep their proportions (a picture with `width` and `height` attributes was stretched to full height)
- Links in the footer's credit line are underlined, so colour is not the only sign of a link
- "Read more", "Learn more" and "Tell me more" links name their subject for screen readers and search engines
- Smaller photo copies for small slots: the App page's pictures weigh 247 KB instead of 710 KB, and the home page picks a 480, 720 or 960 px photo to suit the screen
- Blocks fade in sooner as they scroll into view, so text resting at the bottom of the screen is no longer dimmed

### Benchmarks

Measured on the live demo (https://gb-themes.github.io/ion/) on 13 December 2026, after this release. The 0.3.1 score is in brackets where it changed.

**Lighthouse** through PageSpeed Insights. Mobile is a simulated mid-range phone on a slow 4G connection.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Home | Mobile | 99 (97) | 100 (97) | 100 | 100 (91) | 1.8 s (2.5 s) | 0.031 | 0 ms |
| Home | Desktop | 100 | 97 (93) | 100 | 100 (91) | 0.4 s (0.5 s) | 0.003 | 0 ms |
| App | Mobile | 100 | 100 (96) | 100 | 100 (91) | 1.2 s | 0.031 | 0 ms |
| App | Desktop | 100 | 100 (96) | 100 | 100 (91) | 0.3 s | 0.003 | 0 ms |
| Components | Mobile | 99 (98) | 100 (93) | 100 (92) | 100 | 1.4 s | 0.031 | 30 ms (120 ms) |
| Components | Desktop | 100 | 100 (96) | 100 (92) | 100 | 0.4 s | 0.003 | 30 ms |

One check still fails, on Home (desktop) only: colour contrast, for blocks caught mid-fade as they scroll into view at the bottom edge of the screen.

**W3C HTML checker** (Nu Html Checker, vnu 26.12.12): the ten pages that had errors in 0.3.1 now have none, and the Home, App, Blog and Blog 2 pages were re-checked clean. The other 15 pages were clean before and changed only in the shared footer. Components keeps 6 warnings (five example sections without a heading, one redundant `aria-hidden`).

**Page weight**, transferred and compressed, counting every image including those that load later, on a desktop screen with double pixel density:

| Page | Requests | Total | 0.3.1 |
|---|---|---|---|
| Home | 34 | 548 KB | 855 KB |
| App | 26 | 418 KB | 888 KB |
| Components | 28 | 1,072 KB | 1,074 KB |
| Events | 17 | 321 KB | 325 KB |

The W3C CSS validator was not run again: its findings in 0.3.1 came from the validator not knowing current CSS, and no stylesheet changed in a way that affects them. GTmetrix, WebPageTest and WAVE need an account or an API key and were not run.

## 0.3.1

- Demo dates show the right weekday (Home, Community, Events, Brand and a Components badge were off by a day)
- New App page: nine live phone screens (sign in, home feed, notifications, events, event details, groups, group chat, tool library, your own page), linked from the menu and the home page; a Phone screens section on the Components page, where the same frame also holds your own app screenshot (`.gb-phone-shot`)
- Footer credit line links to the source on GitHub
- Cookie banner switched on in the demo; its cookie policy links open the policy in a dialog over the page
- Toasts and the demo notice move up while the cookie banner is showing, so they no longer cover its buttons

### Benchmarks

Measured on the live demo (https://gb-themes.github.io/ion/) on 13 December 2026.

**Lighthouse** through PageSpeed Insights. Mobile is a simulated mid-range phone on a slow 4G connection.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Home | Mobile | 97 | 97 | 100 | 91 | 2.5 s | 0.031 | 0 ms |
| Home | Desktop | 100 | 93 | 100 | 91 | 0.5 s | 0.003 | 0 ms |
| App | Mobile | 100 | 96 | 100 | 91 | 1.2 s | 0.031 | 0 ms |
| App | Desktop | 100 | 96 | 100 | 91 | 0.3 s | 0.003 | 0 ms |
| Components | Mobile | 98 | 93 | 92 | 100 | 1.4 s | 0 | 120 ms |
| Components | Desktop | 100 | 96 | 92 | 100 | 0.3 s | 0.003 | 0 ms |

Where points were lost:
- The footer's credit-line links stand out by colour only.
- Generic link texts ("Learn more", "Tell me more").
- On Components: the heading showcase skips levels, one card picture is stretched, and the console logs an error.
- Colour contrast was flagged once each, on Home (desktop) and Components (mobile).

**W3C HTML checker** (Nu Html Checker, vnu 26.12.12) on all 29 pages:
- 19 pages have no errors or warnings.
- 9 pages have one error, a heading that skips from h1 to h3: 404, events, login, register, remind, reset, reset-complete, reset-confirm and verify.
- Components has 2 errors, from its heading showcase (h2 followed by h4 and h6) by design, and 6 warnings.

**W3C CSS validator** (CSS level 3 + SVG profile):
- `custom.css` has no errors.
- `ion.css` has 1 error and 11 warnings. The error is the validator crashing on a valid rule; the warnings say custom properties aren't checked.
- `gb-base.css` gives no meaningful result. The validator doesn't know container units (`cqi`, `container-type`), which browsers have supported since 2023: that is 28 errors. It then failed to print another 132 messages.

**Page weight**, transferred and compressed, counting every image including those that load later:

| Page | Requests | Total |
|---|---|---|
| Home | 34 | 855 KB |
| App | 26 | 888 KB |
| Components | 28 | 1,074 KB |
| Events | 17 | 325 KB |

Every page loads the same 77 KB of CSS and 89 KB of JavaScript and no web fonts; the rest is images.

GTmetrix, WebPageTest and WAVE need an account or an API key and were not run.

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
