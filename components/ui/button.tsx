import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap border-[3px] font-pixel text-[10px] uppercase leading-[1.6] tracking-[0.02em] transition-all duration-100 ease-[steps(2,end)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-cyan aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "border-cream bg-gold text-night shadow-[4px_4px_0_0_var(--color-pink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-cream hover:shadow-[6px_6px_0_0_var(--color-pink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
        destructive:
          "border-cream bg-pink text-night shadow-[4px_4px_0_0_var(--color-violet)] hover:bg-cream hover:text-night",
        outline:
          "border-cream bg-panel text-cream shadow-[4px_4px_0_0_var(--color-cyan)] hover:bg-cream hover:text-night",
        secondary:
          "border-cream bg-panel text-cream shadow-[4px_4px_0_0_var(--color-violet)] hover:bg-cream hover:text-night",
        ghost:
          "border-transparent bg-transparent text-cream hover:bg-cream/10 hover:text-gold",
        link: "border-transparent bg-transparent text-cyan underline underline-offset-4 hover:text-gold",
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 px-3 text-[9px] has-[>svg]:px-2.5",
        lg: "h-12 px-6 text-[11px] has-[>svg]:px-4",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
