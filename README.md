# Minds & Ends

The site at [mindsandends.org](https://mindsandends.org): an independent research initiative bringing the humanities into the development of artificial intelligence. An Ultra-Normal project.

## Build

```
node build.mjs
```

No dependencies. The script writes the whole site to `dist/`.

## Change the words

Most of what changes lives in `data/`:

- `questions.json`: the questions, in order, grouped in three sections. Each has a `status` (`running`, `design` or `open`) and, where there is one, the `experiment` it belongs to. Numbers are assigned by the build, so adding a question renumbers the ones after it.
- `experiments.json`: the experiments and what each can show.
- `writing.json`: published pieces, newest first. Only add a link that has been opened and checked.
- `notebook.json`: dated entries, newest first.
- `library.json`: the Library. `q` is the number of the question a work is shelved under, so check these if questions are renumbered. Add a `note` only with a `by`: the name or initials of a person who has read the work. Cite only what has been opened and checked.
- `elsewhere.json`: courses and software listed under Writing.

The mission statement and the About page are in `build.mjs`.

## Scenes

`data/scene1.json` holds the text of Scene 1 and its versions; `data/scene1-runs.json` holds the recorded runs. The page at `/run/scene-1/` is for people. An AI being tested gets pasted text only, never a link to this site. Don't change a scene's text once runs have been recorded against it.

## Deploy on Cloudflare

The site is served by the Cloudflare Worker named `mindsandends`, which is connected to this repository (Worker, Settings, Builds). Build command: `node build.mjs`. Deploy command: `npx wrangler deploy`. `wrangler.jsonc` tells Cloudflare to serve `dist/`.

Every push to `main` redeploys the site. `https://mindsandends.org/version.txt` shows the first seven characters of the commit that is live.

Both `mindsandends.org` and `mindsandends.com` are attached to the Worker as custom domains.

## Rules the site keeps

- Nothing here says a machine cares or thinks as a finding. Experiments record conduct in constructed cases.
- Results are profiles, never a single grade or a ranking.
- Anything unreviewed is labeled unreviewed.
- No case is written and judged by a single AI.

## Brand

`brand/BRAND-IDENTITY.md` is the brand guide (version 1.0), and `brand/images/` holds the five original PNGs, unchanged. The site never serves those originals. `python3 -I tools/images.py` derives the smaller web copies, and the light and dark wordmark into `static/img/`; run it again if an original changes.

The small mark is `brand/images/mark.svg`: two paths approaching a point. `static/favicon.svg` sets it in parchment on a forest tile, and `tools/icons.mjs` renders the PNG sizes from that file. The full wordmark is still raster artwork without a vector master.

## Fonts

Cormorant Garamond, Source Serif 4 and Inter, each under the SIL Open Font License and served from this site. The licence texts are in `static/fonts/`.
