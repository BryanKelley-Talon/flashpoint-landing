# flashpointhistory.com

`npm run build` writes three static pages from one script, `scripts/pages.mjs`, then copies `public/` to `dist/`.

- `/` the front page, for teachers and administrators. `/decisions` leads here.
- `/arena` what the Arena is.
- `/nyscss` the conference page. A build of `main` leaves it out until `LIVE.nyscss` is true.

One set of cards feeds the front page and the conference page. Edit the card once.
Previews (any branch but `main`) are marked noindex.
