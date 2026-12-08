import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/utils";

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn("text-2xl font-semibold sm:text-3xl", className)} {...props} />;
}

export function Text({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm leading-relaxed sm:text-base", className)} {...props} />;
}
