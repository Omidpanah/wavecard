"use client";

import { useEffect } from "react";

export default function ErrorPage({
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
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">مشکلی پیش آمد</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer underline underline-offset-4"
      >
        تلاش دوباره
      </button>
    </main>
  );
}
