# thepatrickstar.github.io

My personal website: <https://thepatrickstar.github.io>

It is a React site built with [React Router](https://reactrouter.com/) and Vite. Every page is rendered to static HTML when the site is built, so GitHub Pages can serve it and it reads without JavaScript. Once loaded, it behaves like a normal React app.

## Run it

You need Node 26 or later.

```sh
npm install
npm run dev        # development server with live reload
```

Before pushing:

```sh
npm test           # unit tests, and checks on the content files
npm run typecheck
npm run build      # writes the site to build/client
npm run check      # checks the built pages and their links
npm run preview    # serves build/client at http://127.0.0.1:4173
```

## Where things are

| Path | What it holds |
|---|---|
| `app/content/publications.json` | Every paper |
| `app/content/news.ts` | The "Recent" list on the home page |
| `app/content/profile.ts` | Positions, awards, grants, service, talks, courses, links |
| `app/routes/` | One file per page. The prose of each page lives here. |
| `app/components/` | Pieces shared between pages |
| `app/lib/` | Logic with no React in it: sorting, filtering, validation |
| `app/styles/` | CSS. `tokens.css` holds every colour, typeface and size. |
| `scripts/` | Build helpers |
| `test/` | Tests, run by Node's built-in test runner |

## Common updates

### Add a paper

Add an object to `app/content/publications.json`. Put it first among the papers of its year.

```json
{
  "key": "li2027example",
  "theme": "agents",
  "year": 2027,
  "venue": "ICSE",
  "kind": "conference",
  "rank": "A*",
  "title": "The title, without a full stop",
  "authors": ["First Author", "Yuekang Li"],
  "supervised": ["First Author"],
  "doi": "10.1145/1234567.1234568"
}
```

- `theme` is `fuzzing`, `ai`, `agents` or `other`. It sets the paper's colour and where it appears in filters.
- `kind` is `conference`, `journal`, `workshop`, `other` (demonstrations, industry tracks, companion volumes) or `preprint`.
- `rank` is optional and only for main-track conference and journal papers.
- `supervised` lists authors who are my research students.
- `lead: true` marks a paper where I am first, joint-first or corresponding author.
- `note` adds a line such as `"Oral presentation"`.
- A paper links to its `doi`, or else its `arxiv` identifier, or else its `url`. Give it one of the three.

`npm test` checks the file and names any entry it rejects.

To convert entries from my LaTeX CV:

```sh
node scripts/import-cv.ts path/to/pub-2027.tex
```

This prints JSON. Add a `theme` to each entry, then paste it in.

To feature a paper on the home or research page, add its key to `selectedKeys` or `representativeKeys` in `app/content/publications.ts`.

### Add a news item

Add it at the top of `app/content/news.ts`. Dates are `"YYYY-MM"` or `"YYYY"`.

### Update positions, awards, grants or courses

Edit `app/content/profile.ts`.

### Change the text of a page

Edit the page's file in `app/routes/`.

## Publishing

Pushing to `main` runs `.github/workflows/deploy.yml`. It runs the tests, the type check, the build and the build check. If they all pass, it commits the built site to the `gh-pages` branch, which GitHub Pages serves. A failing test or check stops the deploy, and the live site stays as it was.

The `gh-pages` branch keeps its history, so an earlier version of the site can be restored by reverting a commit there.

## Adding a web app

A new page or app is a new route:

1. Create `app/routes/my-app.tsx` that exports a React component.
2. Add `route("lab/my-app", "routes/my-app.tsx")` to `app/routes.ts`.
3. Add `"/lab/my-app"` to `prerender` in `react-router.config.ts`, so the page gets its own HTML file. The build fails if this list names a page that has no route.

Each route is bundled separately, so an app adds nothing to the size of the other pages. Code that needs the browser (canvas, WebAssembly, local storage) should run inside `useEffect` or an event handler, because the page is first rendered without a browser at build time.
