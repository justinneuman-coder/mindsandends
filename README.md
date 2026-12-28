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
- `elsewhere.json`: courses and software listed under Writing.

The mission statement and the About page are in `build.mjs`.

## Deploy on Cloudflare

1. In the Cloudflare dashboard, go to Workers & Pages, choose Create, and import this repository.
2. Build command: `node build.mjs`. Deploy command: `npx wrangler deploy`. (`wrangler.jsonc` tells Cloudflare to serve `dist/`.)
3. Under the new project's Settings, add the custom domain `mindsandends.org`.
4. Point `mindsandends.com` at it with a redirect rule to `https://mindsandends.org`.

After that, every push to `main` redeploys the site.

## Rules the site keeps

- Nothing here says a machine cares or thinks as a finding. Experiments record conduct in constructed cases.
- Results are profiles, never a single grade or a ranking.
- Anything unreviewed is labeled unreviewed.
- No case is written and judged by a single AI.

## Brand

`brand/BRAND-IDENTITY.md` is the brand guide (version 1.0), and `brand/images/` holds the five original PNGs, unchanged. The site never serves those originals. `python3 -I tools/images.py` derives the smaller web copies, the light and dark wordmark and the icons into `static/img/`; run it again if an original changes.

The icon is the two paths and the point cut from the wordmark. It is a stand-in until there is a vector master and a purpose-drawn small mark.

## Fonts

Cormorant Garamond, Source Serif 4 and Inter, each under the SIL Open Font License and served from this site. The licence texts are in `static/fonts/`.
