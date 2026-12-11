# Shubham Misra: portfolio

Personal portfolio built with Next.js 16 (App Router, Cache Components) and plain CSS.

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
```

## Where things live

- `src/data/profile.ts`: all the content (name, links, experiments, path, tools, certifications). Edit this to change the copy.
- `src/lib/stats.ts`: live GitHub and LeetCode numbers, cached for an hour with `use cache`. If a source is down, that stat is hidden.
- `src/components/`: the interactive pieces (network backdrop, branching line, command menu, keycaps, contact form).
- `src/app/globals.css`: all styling, including the responsive rules.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Keep the detected settings (Next.js, pnpm). No environment variables are needed.

After the first deploy, Vercel supplies the production domain to the app automatically, which is used for link previews.
