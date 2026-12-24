# Ahmed Wageeh's portfolio

Personal portfolio in English and Arabic, with light and dark themes. It presents real booking systems and lets visitors try the core problem behind them: two people wanting the same seat.

**Live site:** https://ahmedwageehberbesh.github.io/Portfolio/

![Home page with the seat booking demo](docs/images/home-light-en.png)

## Features

- **Seat booking demo:** hold a seat against a countdown, lose one to another customer, or get a ticket. It is a simulation that runs in the browser.
- **Skills linked to projects:** choose a skill to see where it was used and what it did there.
- **Case study with an interactive architecture diagram:** select a part to see its role and connections.
- **Contact form:** sends through Web3Forms when a key is set, or opens the visitor's email app.
- **CV as a PDF,** generated from the content in this repository.

| Arabic, dark theme | Architecture diagram |
|---|---|
| ![Arabic home page in the dark theme](docs/images/home-dark-ar.png) | ![Interactive architecture diagram](docs/images/architecture.png) |

## Run it

You need [Node.js](https://nodejs.org) 22, the version the deployment uses.

```bash
git clone https://github.com/ahmedwageehberbesh/Portfolio.git
cd Portfolio/web
npm install
npm run dev
```

Then open http://localhost:5173.

## Commands

Run these in `web/`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site and reloads it as you edit |
| `npm test` | Tests the seat booking rules |
| `npx tsc` | Checks the types |
| `npm run build` | Regenerates the CV PDF, then builds the site into `web/dist` |
| `npm run preview` | Serves the built site |
| `npm run generate:cv` | Regenerates only the CV PDF |

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, Lucide icons and PDFKit. Hosted on GitHub Pages.

## Documentation

- [Editing content](docs/editing-content.md): change text, projects, skills, the photo and the CV
- [Architecture](docs/architecture.md): how the code is organized and how the main parts work
- [Deployment](docs/deployment.md): how the site is published, and what to do when it goes wrong

[CLAUDE.md](CLAUDE.md) holds the working rules for Claude Code in this repository.
