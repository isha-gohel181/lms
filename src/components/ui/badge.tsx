import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex max-w-full w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-3 py-1 font-sans text-[0.72rem] font-medium leading-snug tracking-[0.01em] whitespace-normal text-left transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25 sm:whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-canvas text-ink border-border",
        lime: "bg-lime text-ink border-[#C9F255]",
        "soft-green": "bg-soft-green text-ink border-[#D7ECAC]",
        lavender: "bg-lavender/75 text-ink border-[#D7BEF6]",
        cyan: "bg-cyan/80 text-ink border-[#BFE4E9]",
        charcoal: "bg-charcoal-elevated text-white/90 border-white/10",
        outline: "border-border bg-surface text-ink-muted",
        placeholder:
          "border-dashed border-border-strong bg-surface-warm text-ink-muted",
        destructive: "bg-destructive/10 text-destructive",
        ghost: "text-ink-muted hover:bg-muted",
        link: "text-ink underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
