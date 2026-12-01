import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url({ protocol: /^https?$/ }),
});

// Reference each variable explicitly: Next.js only inlines literal
// `process.env.NEXT_PUBLIC_*` accesses into the browser bundle.
const result = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (see .env.example):\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
