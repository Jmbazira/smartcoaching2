import Image from 'next/image'
import { cn } from '@/lib/utils'
import { coreServices } from './data'
import { Accent, SectionHeading } from './section-heading'
import type { VariantContent } from './content'

type IntroContent = NonNullable<VariantContent['intro']>

/* Figma: Core Services (2518:10278) */
export function CoreServices({ content }: { content?: IntroContent }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-border bg-background py-14 sm:py-24"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-10" />
      {/* Ambient cream glow, top-left (2518:10280) */}
      <div className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-[rgba(255,243,214,0.05)] blur-[60px]" />

      <div className="sc-container relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="col-span-12 flex flex-col gap-8 self-center lg:col-span-6">
          <SectionHeading>
            {content?.heading ? (
              <>
                {content.heading.lead}
                <br />
                <Accent>{content.heading.accent}</Accent>
              </>
            ) : (
              <>
                We don&apos;t just coach.
                <br />
                <Accent>We analyse.</Accent>
              </>
            )}
          </SectionHeading>

          {/* Introduction paragraphs — the slot a lede previously occupied. */}
          {content?.paragraphs?.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="max-w-[560px] text-lg leading-[28px] text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
            {coreServices.map((service) => (
              <article
                key={service.title}
                className={cn(
                  'flex flex-col gap-2 rounded-xl border border-border bg-[#1c1b1b] p-5 lg:p-[25px]',
                  service.wide && 'sm:col-span-2',
                )}
              >
                <Image
                  src={service.icon.src}
                  alt=""
                  aria-hidden
                  width={service.icon.width}
                  height={service.icon.height}
                />
                <h3 className="pt-[7px] sc-card-title text-foreground">
                  {service.title}
                </h3>
                <p className="whitespace-pre-line text-base leading-6 text-muted-foreground">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Right column: coach image behind a bottom fade (2518:10322).
            Figma desaturates this via a white mix-blend-saturation layer; kept
            in colour here at the client's request. */}
        <div className="col-span-12 lg:col-span-6">
          <div className="relative h-[380px] overflow-hidden lg:h-[764px] rounded-xl border border-border p-px">
            <Image
              src="/images/figma/services-coach.jpg"
              alt="Coach presenting tactical analysis to a player"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[rgba(19,19,19,0)] to-[rgba(19,19,19,0)]" />
          </div>
        </div>
      </div>
    </section>
  )
}
