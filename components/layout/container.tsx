import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Shared page width and side padding, so every section lines up. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[90rem] px-6 lg:px-10 xl:px-16",
        className,
      )}
      {...props}
    />
  );
}
