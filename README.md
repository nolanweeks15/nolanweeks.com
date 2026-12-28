# nolanweeks.com

My resume, staged as a live football game. Twenty small games, each worth five yards, called by two announcers who react to what you do.

- **The game:** `index.html`, with one script per chapter in `js/`
- **The plain resume:** `resume/`, which works with no scripts and prints on paper

No framework, no tracking, nothing saved between visits. The scripts are plain JavaScript and the drawings are canvas and SVG. Built with Claude Code.

## Changing the resume

The full resume, the plain page and the PDF all come from `data/resume.json`.

```bash
node tools/build.mjs
```

```bash
node tools/pdf.mjs
```

The first rebuilds the page. The second makes the PDF and the link preview picture, and needs Playwright.

The timeline, career cards and film reel have their own short text in `js/resume.js` and `js/film.js`.

## Good to know

Players, customers, brands and leads in the games are made up. Trade Lab is an independent tool and isn't affiliated with the NFL or any fantasy platform.

Fonts are Saira and Saira Extra Condensed, under the SIL Open Font License in `fonts/OFL.txt`. Everything else is © Nolan Weeks.
