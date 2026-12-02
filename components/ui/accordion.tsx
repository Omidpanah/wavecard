"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Base UI Accordion styled as stacked glass cards. */
export function Accordion(props: ComponentProps<typeof BaseAccordion.Root>) {
  return <BaseAccordion.Root {...props} />;
}

export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof BaseAccordion.Item>) {
  return (
    <BaseAccordion.Item
      className={cn(
        "rounded-2xl border border-white/10 bg-surface/45 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl transition-colors duration-300",
        "data-[open]:border-trust/50 data-[open]:bg-surface/65",
        className,
      )}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseAccordion.Trigger>) {
  return (
    <BaseAccordion.Header>
      <BaseAccordion.Trigger
        className={cn(
          "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-5 text-start text-base font-medium sm:px-6",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition-[rotate,background-color,color] duration-300 group-data-[panel-open]:rotate-45 group-data-[panel-open]:bg-trust group-data-[panel-open]:text-white motion-reduce:transition-none"
        >
          <Plus className="size-4" />
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionPanel({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseAccordion.Panel>) {
  return (
    <BaseAccordion.Panel
      className={cn(
        "h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-out",
        "data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <div className="px-5 pb-6 text-sm leading-8 text-white/65 sm:px-6 sm:text-base sm:leading-8">
        {children}
      </div>
    </BaseAccordion.Panel>
  );
}
