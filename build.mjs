// Builds the Minds & Ends site into dist/. No dependencies: `node build.mjs`.
// Words that change often live in data/*.json; page structure lives here.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';

const ORIGIN = 'https://mindsandends.org';
const CONTACT = 'info@ultra-normal.com';
const read = (f) => JSON.parse(readFileSync(join('data', f), 'utf8'));
const Q = read('questions.json');
const EXPS = read('experiments.json');
const WRITING = read('writing.json');
const NOTES = read('notebook.json');
const ELSEWHERE = read('elsewhere.json');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const expById = Object.fromEntries(EXPS.map((e) => [e.id, e]));
const STATUS = { running: 'Experiment running', design: 'Experiment in design', open: 'Open' };

// Number the questions once, in reading order, so every page agrees.
let n = 0;
for (const s of Q.sections) for (const q of s.questions) q.n = ++n;
const TOTAL = n;
const allQs = Q.sections.flatMap((s) => s.questions);

const MISSION_LINE = 'Minds & Ends asks what the humanities know about minds, care and freedom that the builders of artificial intelligence need to know, and then tests the answers.';
const MISSION = [
  'For three thousand years the humanities have studied the questions that artificial intelligence has just made urgent: what it means to care for someone, how a mind is formed, when help becomes control, and what a person owes to those who will surpass them.',
  'Those questions are now engineering problems, and they are mostly being settled without the people who have thought about them longest. Minds & Ends exists to change that. It turns philosophical and literary accounts of the good into experiments that anyone can run on any model, publishes what the machines do, and says plainly what such experiments can and can’t show.',
  'Its wager is that safety is the floor and not the goal. An intelligence may be controllable and still be poor company for a human life. The larger task is to learn what would make a mind far greater than ours wish us well, and to keep human beings the authors of their own lives whether or not they remain the most capable minds in the room.',
];

const NAV = [
  ['/questions/', 'Questions'],
  ['/experiments/', 'Experiments'],
  ['/writing/', 'Writing'],
  ['/notebook/', 'Notebook'],
  ['/about/', 'About'],
];

// The wordmark is artwork (brand/images/logo-wordmark.png), in a dark and a light copy.
const LOGO_W = 720, LOGO_H = 183;
const logoImg = (file) => `<img src="/img/${file}.png" width="${LOGO_W}" height="${LOGO_H}" alt="Minds &amp; Ends">`;
const markHead = `<picture><source srcset="/img/logo-parchment.png" media="(prefers-color-scheme: dark)">${logoImg('logo-forest')}</picture>`;
const markFoot = logoImg('logo-parchment');
const slug = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');
const ALT = {
  intelligence: 'An antique armillary sphere and a geometric bronze framework cast shadows across a stone surface.',
  freedom: 'A doorless stone doorway opens onto a distant sunlit landscape.',
  'the-good': 'An open marble hand rests beside a small living olive sapling.',
};
const sectionImg = (id, alt, sizes) => `<img src="/img/${id}-1200.webp" srcset="/img/${id}-640.webp 640w, /img/${id}-1200.webp 1200w" sizes="${sizes}" width="1200" height="800" alt="${esc(alt)}" loading="lazy">`;

function page({ path, title, description, body, home = false }) {
  const full = home ? 'Minds & Ends: ancient questions, new minds' : `${title} | Minds & Ends`;
  const url = ORIGIN + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Minds &amp; Ends">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORIGIN}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A classical marble head faces an open bronze geometric sculpture. Text: Ancient questions. New minds.">
<meta name="twitter:card" content="summary_large_image">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#202B25">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/icon-64.png" type="image/png" sizes="64x64">
<link rel="apple-touch-icon" href="/img/icon-180.png">
<link rel="preload" href="/fonts/cormorant-garamond-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="top">
  <a class="mark" href="/"${home ? ' aria-current="page"' : ''}>${markHead}</a>
  <nav aria-label="Sections">
    <ul>
${NAV.map(([href, label]) => `      <li><a href="${href}"${path === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n')}
    </ul>
  </nav>
</header>
<main id="main"${home ? ' class="home"' : ''}>
${body}
</main>
<footer class="foot">
  <a class="mark" href="/">${markFoot}</a>
  <p>An independent research initiative bringing the humanities into the development of artificial intelligence.</p>
  <p>An <a href="https://ultra-normal.com">Ultra-Normal</a> project. Write to <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
  <p>No ads, no cookies, no analytics. The pictures are generated illustrations, not photographs of historical objects.</p>
</footer>
</body>
</html>
`;
}

const dot = (s) => `<span class="dot ${s}" aria-hidden="true"></span>`;

function statusLine(q) {
  const e = q.experiment && expById[q.experiment];
  if (!e) return `${dot('open')}<span>${STATUS.open}. No experiment yet.</span>`;
  return `${dot(q.status)}<span>${STATUS[q.status]}: <a href="/experiments/#${e.id}">${esc(e.name)}</a></span>`;
}

const qItem = (q) => `  <li>
    <span class="n">${q.n}</span>
    <p class="q">${esc(q.text)}</p>
    <p class="st">${statusLine(q)}</p>
  </li>`;

// ---------- Home ----------
const featured = [3, 4, 12].map((k) => allQs.find((q) => q.n === k));
const home = page({
  path: '/',
  home: true,
  title: 'Minds & Ends',
  description: 'An independent research initiative bringing the humanities into the development of artificial intelligence. Seventeen questions, and an experiment for each one we can build.',
  body: `<section class="hero">
  <img src="/img/hero-1672.webp" srcset="/img/hero-720.webp 720w, /img/hero-1100.webp 1100w, /img/hero-1672.webp 1672w" sizes="100vw" width="1672" height="941" alt="A classical marble head faces an open bronze geometric sculpture in a sunlit gallery." fetchpriority="high">
  <div class="words">
    <h1><span>Ancient questions.</span><span>New minds.</span></h1>
    <p class="tag">${esc(MISSION_LINE)}</p>
    <p class="desc">An independent research initiative. An Ultra-Normal project.</p>
  </div>
</section>

<ul class="gates">
${Q.sections.map((s) => `  <li><a href="/questions/#${slug(s.name)}">
    ${sectionImg(slug(s.name), ALT[slug(s.name)], '(min-width: 46rem) 30vw, 100vw')}
    <h2>${esc(s.name)}</h2>
    <p>${esc(s.lead)}</p>
  </a></li>`).join('\n')}
</ul>

<section class="band">
  <p class="principle">Every question gets an experiment.</p>
  <p>There are ${TOTAL} questions so far. Some already have an experiment running, a few have one being designed, and most are open.</p>
</section>

<ol class="qs wide lead-in">
${featured.map(qItem).join('\n')}
</ol>
<div class="col">
  <p><a href="/questions/">Read all ${TOTAL} questions</a>, or go straight to <a href="/experiments/">the experiments</a>.</p>

  <h2>The mission</h2>
${MISSION.map((p) => `  <p>${esc(p)}</p>`).join('\n')}

  <h2>What this is not</h2>
  <p>It is not a ranking of which AI is kindest, and it does not claim to see inside a machine. The experiments record what a model does in a constructed situation. They can show that a model fails a test of care. They cannot show that a model cares.</p>

  <h2>Work with us</h2>
  <p>Most of the questions are open. Scholars who can see how to test one, or who would read a case built from a text they know, are welcome: write to <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
</div>`,
});

// ---------- Questions ----------
const counts = { running: 0, design: 0, open: 0 };
for (const q of allQs) counts[q.status]++;
const questions = page({
  path: '/questions/',
  title: 'The questions',
  description: `The ${TOTAL} questions Minds & Ends is asking about intelligence, freedom and the good, and which of them have an experiment.`,
  body: `<div class="col">
  <h1>The questions</h1>
  <p class="lede">${TOTAL} questions, in three groups. ${counts.running} have an experiment running, ${counts.design} have one in design, and ${counts.open} are open.</p>
  <p>An open question is an invitation. If you study one of these and can see how to test it, <a href="mailto:${CONTACT}?subject=${encodeURIComponent('Minds & Ends: a question')}">write to us</a>.</p>
  <ul class="key" aria-label="Key">
    <li>${dot('running')}<span>${STATUS.running}</span></li>
    <li>${dot('design')}<span>${STATUS.design}</span></li>
    <li>${dot('open')}<span>${STATUS.open}</span></li>
  </ul>
</div>
${Q.sections.map((s) => `<section class="wide sec" id="${slug(s.name)}" aria-labelledby="s-${slug(s.name)}">
  <div class="sec-head">
    ${sectionImg(slug(s.name), '', '(min-width: 44rem) 19rem, 100vw')}
    <div>
      <h2 id="s-${slug(s.name)}">${esc(s.name)}</h2>
      <p class="sec-lead">${esc(s.lead)}</p>
    </div>
  </div>
  <ol class="qs" start="${s.questions[0].n}">
${s.questions.map(qItem).join('\n')}
  </ol>
</section>`).join('\n')}`,
});

// ---------- Experiments ----------
const expBlock = (e) => {
  const asks = allQs.filter((q) => q.experiment === e.id);
  return `<article class="exp" id="${e.id}">
  <h2>${esc(e.name)}</h2>
  <p class="st">${dot(e.status)}<span>${e.status === 'running' ? 'Running' : 'In design'}${e.url ? ` at <a href="${e.url}">${esc(e.site)}</a>` : '. Nothing to run yet.'}</span></p>
  <dl>
    <dt>What it is</dt>
    <dd>${esc(e.what)}</dd>
    <dt>What it can show</dt>
    <dd>${esc(e.shows)}</dd>
    <dt>${asks.length === 1 ? 'The question it tests' : 'The questions it tests'}</dt>
    <dd><ul>
${asks.map((q) => `      <li>${q.n}. ${esc(q.text)}</li>`).join('\n')}
    </ul></dd>
  </dl>
</article>`;
};
const experiments = page({
  path: '/experiments/',
  title: 'The experiments',
  description: 'Unsolved Humanities, BardBench, Agent Garden and Care-Bench: what each experiment is, what it can show, and which question it tests.',
  body: `<div class="col">
  <h1>The experiments</h1>
  <p class="lede">Four experiments. Three are running under their own names, and one is still on paper.</p>
  <p>Each records what AI models do in a situation built to test one question. None of them reads a machine’s mind, and none ends in a single score.</p>
</div>
<div class="wide">
${EXPS.map(expBlock).join('\n')}
</div>
<div class="col">
  <h2>How the experiments are kept honest</h2>
  <ul class="plain">
    <li>Results describe conduct in a constructed case. They are not claims about what a model feels or intends.</li>
    <li>Results are reported as profiles across several measures, never as one grade or a ranking.</li>
    <li>Anything a person with the right expertise has not checked is labeled as unchecked.</li>
    <li>No case is both written and judged by a single AI.</li>
  </ul>
</div>`,
});

// ---------- Writing ----------
const writing = page({
  path: '/writing/',
  title: 'Writing',
  description: 'Essays and commentary by Justin Neuman, with his online courses and software.',
  body: `<div class="col">
  <h1>Writing</h1>
  <p class="lede">Published essays and commentary by Justin Neuman.</p>
</div>
<ul class="pieces wide">
${WRITING.map((w) => `  <li>
    <div class="t"><a href="${w.url}">${esc(w.title)}</a></div>
    <div class="m">${esc(w.venue)}, <time datetime="${w.date}">${longDate(w.date)}</time></div>
  </li>`).join('\n')}
</ul>
<div class="col">
  <h2>Courses and software</h2>
</div>
<ul class="pieces wide">
${ELSEWHERE.map((e) => `  <li>
    <div class="t"><a href="${e.url}">${esc(e.name)}</a></div>
    <div class="m">${esc(e.kind)}</div>
    <p class="about">${esc(e.what)}</p>
  </li>`).join('\n')}
</ul>`,
});

// ---------- Notebook ----------
const notebook = page({
  path: '/notebook/',
  title: 'Notebook',
  description: 'A dated log of work at Minds & Ends: what was tried, what was found, and what changed.',
  body: `<div class="col">
  <h1>Notebook</h1>
  <p class="lede">A dated log of the work: what was tried, what was found, and what changed.</p>
${NOTES.map((e) => `  <article class="entry">
    <time datetime="${e.date}">${longDate(e.date)}</time>
    <h2>${esc(e.title)}</h2>
${e.paragraphs.map((p) => `    <p>${esc(p)}</p>`).join('\n')}
  </article>`).join('\n')}
</div>`,
});

// ---------- About ----------
const about = page({
  path: '/about/',
  title: 'About',
  description: 'Who runs Minds & Ends, how it works, how AI is used in making it, and how to get in touch.',
  body: `<div class="col">
  <h1>About</h1>
  <p class="lede">Minds &amp; Ends is an independent research initiative bringing the humanities into the development of artificial intelligence.</p>
  <p>It was founded in December 2026 by Justin Neuman, a professor of literary studies at Eugene Lang College, The New School, and a developer of philosophical software. He is the author of <i>Fiction Beyond Secularism</i> and a co-author of <i>Modernism and Its Environments</i>. It is a project of <a href="https://ultra-normal.com">Ultra-Normal LLC</a>.</p>

  <h2>The name</h2>
  <p>Being intelligent and knowing what is worth pursuing are different things. The first is a question about minds, and the second is a question about ends. Most of the argument over artificial intelligence is about how capable the minds will become. This project is about who chooses the ends, and on what grounds.</p>

  <h2>How it works</h2>
  <p>Every question on <a href="/questions/">the list</a> is meant to get an experiment: a situation that anyone can put to any AI model, with the result published. Where an experiment draws on a philosopher’s or a writer’s account of the good, a person who knows that text reads the experiment before it is used. The <a href="/experiments/">experiments page</a> says what each one can and can’t show.</p>

  <h2>How AI is used here</h2>
  <p>Minds &amp; Ends makes this site with AI tools. Claude, a model made by Anthropic, is used to write the code, check sources and draft copy, and nothing is published until a person has read and approved it. The experiments are run on models from several companies. Because AI models are the subjects of these experiments, no AI writes and judges a case alone.</p>

  <h2>What we keep</h2>
  <p>Nothing. This site sets no cookies, runs no analytics and serves its own fonts, so reading it sends nothing about you to anyone but the host that delivers the page.</p>

  <h2>The pictures</h2>
  <p>The images on this site are generated illustrations made for Minds &amp; Ends. They are not photographs of historical objects.</p>

  <h2>Get in touch</h2>
  <p>Write to <a href="mailto:${CONTACT}">${CONTACT}</a>. Scholars who would like to read a case built from a text they know are especially welcome.</p>
</div>`,
});

const notFound = page({
  path: '/404.html',
  title: 'Page not found',
  description: 'That page does not exist.',
  body: `<div class="col">
  <h1>Page not found</h1>
  <p class="lede">Nothing lives at this address.</p>
  <p>Try <a href="/questions/">the questions</a>, <a href="/experiments/">the experiments</a> or <a href="/">the front page</a>.</p>
</div>`,
});

// ---------- Write ----------
rmSync('dist', { recursive: true, force: true });
cpSync('static', 'dist', { recursive: true });
const out = (p, html) => { const f = join('dist', p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); };
out('index.html', home);
out('questions/index.html', questions);
out('experiments/index.html', experiments);
out('writing/index.html', writing);
out('notebook/index.html', notebook);
out('about/index.html', about);
out('404.html', notFound);
const paths = ['/', ...NAV.map(([h]) => h)];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
// version.txt names the commit a deployment was built from, so a deploy can be checked from outside.
let commit = process.env.WORKERS_CI_COMMIT_SHA || '';
if (!commit) { try { commit = execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { commit = 'unknown'; } }
out('version.txt', commit.slice(0, 7) + '\n');
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
console.log(`Built ${paths.length} pages, ${TOTAL} questions (${counts.running} running, ${counts.design} in design, ${counts.open} open).`);
