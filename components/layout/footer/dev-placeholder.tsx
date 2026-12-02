/** Marks where missing real content goes. Renders nothing in production. */
export function DevPlaceholder({ label }: { label: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <span className="inline-flex rounded-lg border border-dashed border-amber-400/50 px-2.5 py-1 text-xs text-amber-200/80">
      {label} (فقط در حالت توسعه)
    </span>
  );
}
