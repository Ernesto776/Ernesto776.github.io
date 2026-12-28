# Ernesto's Personal Portfolio (Ernesto776.github.io)

A responsive personal developer portfolio hosted on GitHub Pages.
Built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**
featuring a somewhat older visual aesthetic,
interactive cross-repo demo launchers, and automated GitHub Actions
deployments.

---

## Live Website
Once pushed to the `main` branch, the site automatically deploys via GitHub
Actions at:
[https://ernesto776.github.io/](https://ernesto776.github.io/)

---

## Tech Stack
- **Framework**: React 18
- **Bundler & Dev Server**: Vite
- **Styling**: Tailwind CSS with custom portal window and bevel utilities
- **Icons**: Lucide React
- **Testing**: Vitest & React Testing Library
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`)

---

## Project Structure
```
Ernesto776.github.io/
├── .github/workflows/
│   └── deploy.yml                # CI/CD deploy + game & demo bundles
├── index.html                    # Main portfolio HTML entrypoint
├── play-try-harder.html          # Dedicated Try Harder Arcade Player page
├── play-writing-assistant.html   # Dedicated Writing Assistant Demo page
├── package.json                  # Dependencies and scripts
├── vite.config.js                # Vite multi-page & Vitest configuration
├── vite-plugins/
│   └── localGamesPlugin.js       # Local dev/preview server for demo builds
├── tailwind.config.js            # Tailwind config with portal color tokens
├── postcss.config.js             # PostCSS plugins
├── src/
│   ├── main.jsx                  # Portfolio React root mount
│   ├── playTryHarderMain.jsx     # Arcade Player React root mount
│   ├── playWritingAssistantMain.jsx # Writing Assistant React root mount
│   ├── App.jsx                   # Main portfolio layout on grid canvas
│   ├── index.css                 # Global grid, portal window & bevel styles
│   ├── data/
│   │   └── projectsData.js       # Central project & skill data registry
│   ├── utils/
│   │   └── windowLauncher.js     # Popup launcher with tab fallback
│   └── components/
│       ├── PortalWindow.jsx      # Reusable window chrome component
│       ├── Navbar.jsx            # Sticky portal top navigation toolbar
│       ├── Hero.jsx              # Welcome window & About system specs
│       ├── ProjectCard.jsx       # Reusable windowed project card
│       ├── ProjectShowcase.jsx   # Folder-tab filter & projects grid
│       ├── EmbedDemoShell.jsx    # Shared iframe demo wrapper shell
│       ├── TryHarderPlayer.jsx   # Responsive 16:9 HTML5 arcade player
│       ├── WritingAssistantPlayer.jsx # Writing Assistant showcase wrapper
│       ├── SkillsSection.jsx     # Windowed tech stack directory
│       └── Footer.jsx            # Contact window & status bar
└── tests/
    ├── setupTests.js             # Testing library environment setup
    ├── App.integration.test.jsx  # Portfolio filter & play flow tests
    ├── PortalWindow.test.jsx     # Window chrome unit tests
    ├── ProjectCard.test.jsx      # Card & demo launcher button tests
    ├── TryHarderPlayer.test.jsx  # Arcade player availability & UI tests
    ├── WritingAssistantPlayer.test.jsx # Writing Assistant player tests
    ├── localGamesPlugin.test.js  # Static middleware path safety tests
    ├── projectsData.test.js      # Data schema integrity tests
    └── windowLauncher.test.js    # Window open & fallback tests
```

---

## Interactive Demo Windows & Cross-Repo Auto-Sync

- **Try Harder (`play-try-harder.html`)**: Clicking **Play Game** opens a
  dedicated centered window serving the compiled HTML5 game from
  `/games/try-harder/`.
- **Writing Assistant (`play-writing-assistant.html`)**: Clicking
  **Try Interactive Demo** opens a dedicated centered window serving the
  React + Fluent UI browser showcase from `/demos/writing-assistant/`.

### Local Development Serving
During `npm run dev` or `npm run preview`, `vite-plugins/localGamesPlugin.js`
automatically serves sibling repository builds without committing binaries:
- `/games/try-harder/` ← `../Try-Harder-restoration-project/export/html5/bin/`
- `/demos/writing-assistant/` ← `../Microsoft-grammar-spellcheck/frontend/dist/`

### GitHub Actions Cross-Repo Secrets
Because both upstream repositories are private, `deploy.yml` reads:
- `TRY_HARDER_REPO_TOKEN` (and optional `WRITING_ASSISTANT_REPO_TOKEN`, falling
  back to `TRY_HARDER_REPO_TOKEN`) in **Ernesto776.github.io**.
- `PORTFOLIO_DISPATCH_TOKEN` in **Try-Harder-restoration-project** and
  `PORTFOLIO_DISPATCH_TOKEN` / `PAGES_DEPLOY_TOKEN` in
  **Microsoft-grammar-spellcheck** to dispatch `repository_dispatch` rebuilds
  whenever either `main` branch is updated.
- Optional variable `WRITING_ASSISTANT_API_URL` in **Ernesto776.github.io** if
  a live FastAPI backend is hosted; otherwise offline sample essays run
  automatically.
