import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/*
 * Single source of truth for every call-to-action on the site.
 *
 * One type size (Inter Medium 24/32, mixed case per the supplied hero design)
 * and one padding for all buttons, so the nav
 * CTA, hero CTAs, card CTAs and form submit are identical in size and
 * typography. Previously there were five primary buttons across four different
 * sizes and two different fonts.
 *
 * `block` only changes width — it deliberately keeps the same type size and
 * vertical padding so a full-width button still matches the others in height.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg text-2xl font-medium leading-8 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-70',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline:
          'border border-border-strong text-foreground hover:border-foreground/40 hover:bg-white/5',
      },
      block: {
        true: 'w-full px-8 py-4',
        false: 'px-8 py-4',
      },
    },
    defaultVariants: {
      variant: 'primary',
      block: false,
    },
  },
)

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, block, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, block }), className)}
      {...props}
    />
  )
}

export { buttonVariants }
