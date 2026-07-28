import { cn } from '@/lib/utils'

/*
 * Every section heading in the design is Bebas Neue 72/72, tracking 1.44px,
 * uppercase — with the emphasised line in brand yellow. Wrap that line in
 * <Accent> at the call site.
 */
export function SectionHeading({
  as: Tag = 'h2',
  align = 'left',
  className,
  children,
}: {
  as?: 'h1' | 'h2'
  align?: 'left' | 'center'
  className?: string
  children: React.ReactNode
}) {
  return (
    <Tag
      className={cn(
        'font-display text-[72px] uppercase leading-[72px] tracking-[1.44px] text-foreground',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-primary">{children}</span>
}

/* Section body copy: Inter Regular 16/24 in the warm muted tone. */
export function SectionLede({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p className={cn('text-base leading-6 text-muted-foreground', className)}>{children}</p>
  )
}
