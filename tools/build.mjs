// Turns data/resume.json into the plain resume page and the copy the games read.
// Run: node tools/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const raw = readFileSync(new URL('data/resume.json', root), 'utf8');
const r = JSON.parse(raw);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const entry = e => `
      <article>
        <p class="when">${esc(e.when)}</p>
        <div>
          <h3>${esc(e.title)}</h3>${(e.roles || []).map(([t, d]) => `
          <p class="role"><b>${esc(t)}</b> <span>${esc(d)}</span></p>`).join('')}${e.intro ? `
          <p>${esc(e.intro)}</p>` : ''}${e.did ? `
          <ul>${e.did.map(x => `
            <li>${esc(x)}</li>`).join('')}
          </ul>` : ''}
        </div>
      </article>`;

const page = `<!DOCTYPE html>
<html lang="en">
<!-- Made by tools/build.mjs from data/resume.json. Edit the data, not this page. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(r.name)}, resume</title>
<meta name="description" content="${esc(r.headline)}. ${esc(r.summary)}">
<link rel="canonical" href="https://nolanweeks.com/resume/">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(r.name)}, resume">
<meta property="og:description" content="${esc(r.summary)}">
<meta property="og:url" content="https://nolanweeks.com/resume/">
<meta property="og:image" content="https://nolanweeks.com/img/preview.png?v=2">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../css/fonts.css">
<link rel="stylesheet" href="../css/resume.css">
</head>
<body>
<main>
  <header>
    <img src="../img/nolan.webp" width="132" height="132" alt="${esc(r.name)}">
    <div>
      <h1>${esc(r.name)}</h1>
      <p class="head">${esc(r.headline)}</p>
      <p class="links">${r.links.map(l => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(' ')}</p>
    </div>
    <nav><a class="btn hot" href="nolan-weeks-resume.pdf" download>Get the PDF</a><a class="btn" href="../">Play it instead</a></nav>
  </header>
  <p class="sum">${esc(r.summary)}</p>
  <section>
    <h2>Work</h2>${r.work.map(entry).join('')}
  </section>
  <section>
    <h2>Education</h2>${r.education.map(entry).join('')}
  </section>
  <section class="short">
    <h2>Tools and certificates</h2>
      <article><p class="when">Tools</p><p>${r.tools.map(esc).join(', ')}</p></article>
      <article><p class="when">Certificates</p><p>${r.certificates.map(esc).join(', ')}</p></article>
  </section>
</main>
</body>
</html>
`;

writeFileSync(new URL('resume/index.html', root), page);
writeFileSync(new URL('js/resume-data.js', root), `/* Made by tools/build.mjs from data/resume.json. */\nwindow.RESUME=${JSON.stringify(r)};\n`);
console.log('Built resume/index.html and js/resume-data.js');
