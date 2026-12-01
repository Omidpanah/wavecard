"use client";

import { useEffect } from "react";

// Replaces the root layout, so it cannot rely on global styles or fonts.
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="fa" dir="rtl" style={{ colorScheme: "light dark" }}>
      <body
        style={{
          fontFamily: "Vazirmatn, system-ui, sans-serif",
          padding: "4rem 1.5rem",
          textAlign: "center",
        }}
      >
        <title>مشکلی پیش آمد</title>
        <h1>مشکلی پیش آمد</h1>
        <button type="button" onClick={() => retry()}>
          تلاش دوباره
        </button>
      </body>
    </html>
  );
}
