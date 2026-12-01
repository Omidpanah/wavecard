# Wavecard Pro

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion and Swiper.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts

| Script              | Purpose                                 |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Start the development server            |
| `npm run build`     | Create a production build               |
| `npm start`         | Serve the production build              |
| `npm run check`     | Check formatting, lint rules and types  |
| `npm run format`    | Format all files with Prettier          |
| `npm run lint:fix`  | Fix lint errors where possible          |
| `npm run typecheck` | Generate route types and run TypeScript |

## Structure

- `app/`: routes, layouts, error pages and metadata files
- `config/site.ts`: site name, description, language and direction
- `lib/env.ts`: validated environment variables
- `lib/utils.ts`: shared helpers such as `cn`
