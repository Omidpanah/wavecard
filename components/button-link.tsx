import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function ButtonLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-white font-medium whitespace-nowrap text-black transition-colors duration-200 hover:bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:bg-neutral-400",
        className,
      )}
      {...props}
    />
  );
}
