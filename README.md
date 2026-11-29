This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Cloudflare Pages (static export)

The site is built as a static HTML export (`output: "export"` in `next.config.ts`).

| Setting                | Value                                   |
| ---------------------- | --------------------------------------- |
| Framework preset       | None                                    |
| Build command          | `npm run build`                         |
| Build output directory | `out`                                   |
| Root directory         | `/` (repository root)                   |
| Environment variables  | `NODE_VERSION=22`, `NEXT_PUBLIC_BASE_URL=https://qattanglobal.com` |

- `functions/_middleware.ts` is a Pages Function that redirects locale-less URLs
  (`/`, `/about`, …) to `/en/…` or `/ar/…` from the `Accept-Language` header.
- `public/_routes.json` limits that Function to locale-less paths; localized
  pages and assets are served straight from the CDN.
- `public/_headers` sets long-lived caching for hashed `/_next/static/*` files.
- Unknown URLs are served `out/404.html` with a 404 status.
- Build on Linux (as Cloudflare does). On Windows, Next.js 16.2 writes client
  prefetch files into nested folders, which breaks prefetching locally only.

Local preview: `npm run build && npx wrangler pages dev out`.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
