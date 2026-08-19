import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/*
 * Single source of truth for every call-to-action.
 *
 * Typeface is Bebas Neue, taken from the hero CTA in the approved design
 * (Website Design / Hero Section, node 2162:10557): Bebas Neue Regular 28/38.4
 * in #3b2f00 on #ffd400, 8px radius, 64px tall. No `font-medium` — Bebas Neue
 * ships a single weight, so a weight class would silently do nothing.
 *
 * Sizes:
 *   default — 28/38.4 with 12.8px vertical padding, giving the designed 64px
 *             height (hero and card CTAs, plus the form submit via `block`).
 *             Steps down to 24/32 below sm; the design is drawn at 1610px wide
 *             and full-size CTAs crowded the hero on a phone.
 *   nav     — the same face, scaled to ~48px so the CTA sits inside the 80px
 *             header rather than filling it.
 *
 * Bebas Neue is caps-only by design, so these render uppercase without a
 * text-transform; the labels stay sentence case in the source for readability.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-3 whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-70',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline:
          'border border-border-strong text-foreground hover:border-foreground/40 hover:bg-white/5',
      },
      size: {
        default:
          'font-display rounded-lg px-6 py-3 text-2xl leading-8 sm:px-10 sm:py-[12.8px] sm:text-[28px] sm:leading-[38.4px]',
        nav: 'font-display rounded-sm px-6 py-3 text-xl leading-6',
      },
      block: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
      block: false,
    },
  },
)

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, block, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, block }), className)}
      {...props}
    />
  )
}

export { buttonVariants }
