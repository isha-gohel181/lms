import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-xl border border-input bg-surface-warm px-3.5 py-2.5 font-sans text-base leading-relaxed text-ink transition-[background-color,border-color,box-shadow] duration-150 outline-none placeholder:text-ink-subtle focus-visible:border-ink focus-visible:bg-surface focus-visible:ring-3 focus-visible:ring-ink/10 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-55 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/15 sm:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
