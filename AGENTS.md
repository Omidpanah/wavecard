# WaveCard: rules for coding agents

WaveCard sells digital gift cards (Apple, Google Play and others) to Persian
speakers. These rules describe how the project is built. Follow them for every
change. When a rule and a request conflict, ask the user before going ahead.

Read the managed Next.js block at the end of this file as well: this project uses
a recent Next.js whose APIs differ from older versions.

## Stack

| Concern                 | Use                                                  |
| ----------------------- | ---------------------------------------------------- |
| Framework               | Next.js 16, App Router, Cache Components, Turbopack  |
| UI                      | React 19, TypeScript in strict mode                  |
| Styling                 | Tailwind CSS 4                                       |
| UI components           | Base UI (`@base-ui/react`), styled with Tailwind     |
| Client requests         | TanStack Query (`@tanstack/react-query`)             |
| Client state            | Zustand, only when state must be shared              |
| Validation              | Zod                                                  |
| Icons                   | `lucide-react`                                       |
| Animation               | Motion (`motion/react`), or CSS for simple cases     |
| Carousels               | Swiper                                               |
| Forms (when needed)     | React Hook Form with `@hookform/resolvers/zod`       |
| Tests (when added)      | Vitest and React Testing Library; Playwright for E2E |
| Formatting and linting  | Prettier, ESLint (`npm run check`)                   |

Not every package above is installed yet. Install one the first time a task needs
it, following "Packages" below.

## Packages

- Install the latest stable version: check it with `npm view <package> version`,
  then run `npm install <package>@latest`. Never install a version from memory.
- Before a major upgrade, read the package's migration guide and confirm the
  project's other packages support the new major. If they do not, keep the
  current major and tell the user.
- Before adding a package that is not in the stack table, ask the user. Prefer
  what Next.js, React or an installed package already provides.
- Install only maintained packages. Do not install deprecated ones.
- Commit `package-lock.json` with every dependency change. Use `npm` only.
- Known holds (re-check on each upgrade):
  - TypeScript stays on 6.0 (`~6.0.x`): `typescript-eslint` and
    `eslint-config-next` support TypeScript below 6.1 only.
  - ESLint 10 works, but `eslint-plugin-react`, `eslint-plugin-jsx-a11y` and
    `eslint-plugin-import` do not list it as a peer yet, so `npm install` prints
    peer warnings. Do not use `--force` or `--legacy-peer-deps` to hide them.
  - `@types/node` follows the Node.js major in `.nvmrc`, not the latest version.

## Project structure

```text
app/                  Routes only: page, layout, loading, error, route handlers
components/
  ui/                 Base UI components styled for the project (dialog, menu)
  layout/             Header, footer, Container
  sections/<name>/    Page sections composed from ui and features
features/<name>/      One business domain, such as gift-cards, cart or auth
  api/                Request functions, query keys and query options
  components/         Components used only by this feature
  hooks/              Hooks used only by this feature
  store.ts            Zustand store, if the feature needs one
  schemas.ts          Zod schemas and the types inferred from them
  index.ts            The feature's public exports
lib/                  Framework-agnostic helpers (env, utils, query client)
config/               Static configuration such as site.ts
public/               Static files
```

- Keep `app/` thin. A page fetches data and composes sections; logic lives in
  `features/` and `lib/`.
- Import another feature only through its `index.ts`. Never import from inside
  another feature's folders.
- Put code in a feature until a second feature needs it, then move it to
  `components/ui` or `lib`.
- Use the `@/` import alias. Do not use relative paths that leave the current
  folder (`../`).
- File names are kebab-case (`gift-card-list.tsx`). Components are PascalCase
  named exports. Default exports only where Next.js requires them.
- One component per file. Split a file once it handles more than one concern.

## Server and Client Components

- Components are Server Components by default. Add `"use client"` only for state,
  effects, event handlers or browser APIs, and put it on the smallest component
  that needs it.
- Pass Server Components to Client Components as `children` instead of turning
  a whole tree into client code.
- Code that must never reach the browser (secrets, database access) imports
  `server-only`.
- Cache Components is on. Wrap data that changes per request in `<Suspense>`, and
  cache data that can be shared with `"use cache"`, `cacheLife` and `cacheTag`.

## Data fetching

- **Server Components** fetch directly (with `fetch` or the data access layer).
  Do not use TanStack Query on the server except to prefetch for the client.
- **Client Components** make every request through TanStack Query. No `fetch` in
  `useEffect`, and no request state in `useState` or Zustand.
- Keep request functions and query options in `features/<name>/api/`. Build every
  query key from a factory in that folder, never as an inline array:

  ```ts
  export const giftCardKeys = {
    all: ["gift-cards"] as const,
    detail: (id: string) => [...giftCardKeys.all, id] as const,
  };
  ```

- Validate every response with the feature's Zod schema before returning it.
- Use `useMutation` for writes, and invalidate or update the affected queries in
  `onSuccess`.
- Set up the provider, server prefetching and hydration as in
  `node_modules/next/dist/docs/app/guides/client-side-data-fetching/tanstack-query.md`:
  one `QueryClient` per server render, one shared client in the browser, a sensible
  default `staleTime`, and queries needed on first render behind `<Suspense>`.
- Load TanStack Query Devtools in development only.

## State management

Choose the smallest option that works:

1. Server data: TanStack Query.
2. State in the URL (filters, tabs, pagination): search params.
3. State used by one component or a parent and its children: `useState`.
4. Client state shared across distant components (cart, UI preferences): Zustand.

Zustand rules:

- One store per feature, in `features/<name>/store.ts`.
- Read with selectors (`useCartStore((s) => s.items)`), never the whole store.
- Keep actions inside the store. Components call actions; they do not call
  `setState` directly.
- If a store's initial state comes from the server, or differs per user, create
  the store per request through a React context provider. A store defined at module
  level is shared between requests on the server.
- Use the `persist` middleware only for data that is safe to keep in the browser.

## Styling

- Style with Tailwind utility classes. Merge conditional classes with `cn()` from
  `@/lib/utils`.
- Define colors, fonts and other design tokens once, in `@theme` in
  `app/globals.css`. Do not hard-code hex values in components.
- Use a CSS Module only for effects Tailwind cannot express cleanly, such as the
  layered 3D scene in `components/sections/hero/hero.module.css`. Use inline
  `style` only to pass CSS custom properties or Motion values, and in
  `app/global-error.tsx`, which renders without the global stylesheet.
- The site is right-to-left. Use logical utilities (`ms-*`, `pe-*`, `start-*`,
  `end-*`, `text-start`) instead of `ml-*`, `pr-*`, `left-*`, `right-*`,
  `text-left`. Check new UI in RTL.
- The site is dark only.
- Put every section inside `Container` (`@/components/layout/container`) so
  content lines up at every width.
- Buttons are solid colors with no gradients. Hover and active states use neutral
  shades.
- Design mobile first, and check 375px, 768px, 1024px, 1440px and wider.

## UI components

Build the project's components on Base UI (`@base-ui/react`), a library of
unstyled, accessible components. It handles focus, keyboard support, ARIA and
positioning, so that logic is never written by hand.

- Use Base UI for every interactive component it offers: Dialog, AlertDialog,
  Drawer, Popover, Tooltip, Menu, ContextMenu, NavigationMenu, Select,
  Combobox, Autocomplete, Tabs, Accordion, Collapsible, Checkbox, Radio,
  Switch, Slider, NumberField, OTPField, Field, Form, Toast, ScrollArea and the
  rest. Check its exports before building something interactive.
- Do not add another component library (Radix, Headless UI, shadcn/ui, MUI) or
  build these components from scratch.
- Import each component from its own path:
  `import { Dialog } from "@base-ui/react/dialog"`.
- Wrap each Base UI component once in `components/ui/<name>.tsx`, with the
  project's Tailwind styles. Features and sections import from `components/ui`,
  not from `@base-ui/react` directly, so a component looks the same everywhere.
- Style states with the data attributes Base UI sets, such as `data-open`,
  `data-disabled`, `data-highlighted` and `data-checked`
  (`data-[open]:bg-white/10`). Check each component's docs for its attributes.
- Render a part as another element with the `render` prop, for example a menu
  item as a `next/link` `Link`.
- The site is right-to-left. Wrap the app once in Base UI's `DirectionProvider`
  with `direction="rtl"`, so keyboard navigation and popup placement follow RTL.
- Base UI components are Client Components. Keep each one in the smallest
  `"use client"` component that needs it.
- Swiper stays the carousel, since Base UI has none. The mobile menu in
  `components/layout/mobile-menu.tsx` predates this rule and uses a native
  `<dialog>`; move it to Base UI's Drawer or Dialog the next time it changes.

## Icons, images and fonts

- Use `lucide-react` for every UI icon, imported one icon at a time
  (`import { ShoppingCart } from "lucide-react"`).
- Lucide does not include brand logos, so brand logos (Apple, Google Play) come
  from `@/components/icons`. Add new brand logos there.
- Use `next/image` for images and `next/font` for fonts. Never use `<img>` or a
  stylesheet `<link>` for fonts.
- Icons that only decorate get `aria-hidden`. Icon-only buttons get an
  `aria-label`.

## Animation

- Use CSS transitions for simple hover and state changes, and Motion
  (`motion/react`) for anything more. Never import `framer-motion`.
- Animate `transform`, `opacity` and `filter`, not layout properties.
- Respect reduced motion: wrap Motion in `<MotionConfig reducedMotion="user">` and
  guard CSS animations with `prefers-reduced-motion`.
- Animate Base UI popups with CSS through `data-starting-style` and
  `data-ending-style`. For Motion, pass a `motion` element through the `render`
  prop. For exit animations, control the open state yourself, add `keepMounted`
  to the `Portal` and wrap it in `AnimatePresence`.

## Language and content

- User-facing text is Persian. Code, comments, commit messages and these rules
  are English.
- Read `lang`, `dir`, the site name and the site URL from `config/site.ts`.
- Format numbers, prices and dates with `Intl` and the `fa-IR` locale. Do not
  build formatted strings by hand.

## TypeScript and validation

- No `any`, and no `@ts-ignore` without a comment that explains why.
- Derive types from Zod schemas with `z.infer` instead of writing them twice.
- Validate data at every boundary: environment variables (`lib/env.ts`), API
  responses, form input, search params and route params.
- Read environment variables only through `env` from `@/lib/env`. Add each new
  variable to the schema there and to `.env.example`.

## Accessibility

- Use semantic elements: `button` for actions, `a` or `Link` for navigation.
- Every interactive element works with the keyboard and shows a visible focus
  style.
- Images have Persian `alt` text, or `alt=""` when they only decorate.

## Security

- Only variables prefixed with `NEXT_PUBLIC_` reach the browser. Never give a
  secret that prefix.
- Never commit `.env*` files except `.env.example`.
- Check authentication and authorization on the server, in the data access layer,
  route handler or server action. Never rely on hiding UI alone.
- Security headers are set in `next.config.ts`. Do not remove them.

## Errors and loading

- Every route that loads data has a `loading.tsx` or a `<Suspense>` fallback, and
  an `error.tsx` where a failure should not take down the whole page.
- Show Persian error messages that tell the user what to do next. Never show raw
  error text from the server.

## Before you finish a task

1. Run `npm run check` (format, lint, types) and `npm run build`. Both must pass.
2. Open the change in a browser at mobile and desktop widths. Check the console
   for errors.
3. Report what you verified and what you could not verify.

## Git

- Never commit to `main` directly. Branch from `dev` with a prefix: `feature/`,
  `fix/`, `chore/`, `refactor/`.
- Write commit messages in English using Conventional Commits (`feat:`, `fix:`,
  `chore:`, `refactor:`, `docs:`, `test:`, `style:`, `perf:`).
- Show the commit message to the user and wait for approval before committing.
  Do not add a `Co-Authored-By` line.
- Do not push, merge or delete branches unless the user asks.
- Never commit `.claude/`, `.mcp.json` or `.env.local`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
