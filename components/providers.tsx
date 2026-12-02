"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import type { ReactNode } from "react";

/** App-wide client providers. Base UI needs the direction for RTL behaviour. */
export function Providers({
  dir,
  children,
}: {
  dir: "ltr" | "rtl";
  children: ReactNode;
}) {
  return <DirectionProvider direction={dir}>{children}</DirectionProvider>;
}
