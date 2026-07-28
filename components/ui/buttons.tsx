import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/*
 * Button treatments measured from Figma Hero (2518:10233 / 10235) and the
 * TopNavBar CTA (2518:10276). Note the nav CTA is square and set in Bebas
 * Neue, while the hero pair are 8px-radius and set in Inter Medium.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline:
          'border border-border-strong text-foreground hover:border-foreground/40 hover:bg-white/5',
      },
      size: {
        // Hero CTAs: Inter Medium 24/38.4
        lg: 'rounded-lg px-8 py-3 text-2xl font-medium leading-[38.4px]',
        // Nav CTA: Bebas Neue 28/38.4, square corners
        nav: 'font-display px-6 pb-[8.39px] pt-[7px] text-[28px] uppercase leading-[38.4px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'lg',
    },
  },
)

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { buttonVariants }
