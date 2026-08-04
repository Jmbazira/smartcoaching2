import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/*
 * Single source of truth for every call-to-action.
 *
 * Sizes are measured off the approved design board:
 *   default — Inter Medium 24/32, 8px radius, ~62px tall (hero and card CTAs,
 *             plus the form submit via `block`)
 *   nav     — the same Inter Medium face, scaled down to ~48px tall so the CTA
 *             sits comfortably inside the 80px header rather than filling it
 *
 * Both sizes share one typeface. The approved design set the header button in
 * condensed Bebas caps, but every button now uses Inter for consistency.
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
        default: 'rounded-lg px-8 py-4 text-2xl font-medium leading-8',
        nav: 'rounded-sm px-6 py-3 text-lg font-medium leading-6',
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
