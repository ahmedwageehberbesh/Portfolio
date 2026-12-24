# Architecture

The site is a single-page React app with no backend. Everything visitors see comes from typed content files.

## Folders

```
web/
  public/              Photo, CV and favicon
  scripts/             CV PDF generator
  tests/               Booking rule tests
  src/
    App.tsx            Chooses the home page or a case study
    index.css          Theme colors, font and base styles
    content/           All text and data, in English and Arabic
    context/           Language and theme
    hooks/             Case study route
    components/
      layout/          Navbar, footer, section, skip link
      sections/        Home page sections
      booking-demo/    Seat booking demo
      case-study/      Case study page and diagrams
      ui/              Buttons, headings, icons
```

## Routing

GitHub Pages serves static files only, so pages live in the URL hash:

| URL | Shows |
|---|---|
| `#projects` | A section of the home page |
| `#/projects/afifi-travel`, `#/projects/nasq` | A case study |
| `#/projects/afifi-travel/architecture` | A section of the case study |

`parseCaseStudyRoute()` reads these and `caseStudyPath()` builds them, both in `content/case-studies/index.ts`. A plain `#architecture` link inside a case study would leave the case study, so always use `caseStudyPath()`.

`App.tsx` scrolls to the target after a page change, because the target does not exist yet when the browser handles the link.

## Language and theme

`LanguageContext` provides the current text as `copy` and sets the page's language and direction. `ThemeContext` sets `data-theme` on the page. Both remember the visitor's choice in `localStorage`. The site starts in English, and in the theme of the visitor's system.

Colors are variables in `index.css`, with one set per theme. Seat yellow is only used as a background, because yellow text is hard to read on a light page.

## Seat booking demo

The rules are a pure function in `booking-demo/bookingMachine.ts`. `BookingDemo.tsx` only displays the state.

```mermaid
stateDiagram-v2
    [*] --> browsing
    browsing --> selected: choose a seat
    selected --> held: hold
    selected --> browsing: hold, but someone else took it (409)
    held --> confirmed: confirm in time
    held --> browsing: release or time runs out
    held --> selected: choose another seat
    confirmed --> browsing: book another
```

- The visitor's map can be behind the server. That is why a seat can look free and still be refused.
- The current time is passed in with each action, so tests can check expiry without waiting.
- Nothing is sent over the network.

## Architecture diagram

`case-study/diagrams/ArchitectureExplorer.tsx` draws the diagram from `architectureMaps` in `content/case-studies/diagrams.ts`, which lists the parts and their connections. The label and description of each part are in `architecture.parts` of the case study, in both languages, under the same id.

`caseStudyDiagrams` in the same file chooses the smaller diagrams each case study shows.
