import Image from 'next/image'
import { Accent, SectionHeading } from './section-heading'
import { processSteps, type ProcessVisual } from './data'
import type { VariantContent } from './content'

type StepsContent = NonNullable<VariantContent['steps']>

/*
 * Figma: Our Analysis Process (2518:10327).
 * Each card holds a 128px "visual container" with a bespoke faux-UI graphic;
 * they are reproduced with the same primitives the design uses (bars, dots,
 * rules) rather than flattened to images, except the radar chart which is an
 * exported SVG.
 */
export function Process({ content }: { content?: StepsContent }) {
  const steps = content?.items ?? processSteps

  return (
    <section
      id="process"
      className="relative border-t border-border-subtle bg-background py-14 sm:py-24"
    >
      <div className="sc-container flex flex-col items-center gap-20">
        {/*
          The design tightens this heading to -3.6px, which is -0.05em at its
          72px desktop size. Applied as px it stayed -3.6px at the 36px mobile
          size — -0.1em, twice the relative tightness — and the letters ran into
          each other. Bebas Neue is already condensed, so on a phone the
          negative tracking is dropped entirely in favour of the same spacing
          every other heading uses; from lg up the design's value applies
          unchanged.
        */}
        <SectionHeading
          align="center"
          className="max-w-[768px] text-accent lg:tracking-[-0.05em]"
        >
          {content?.heading ? (
            <>
              {content.heading.lead}
              <br />
              <Accent>{content.heading.accent}</Accent>
            </>
          ) : (
            <>
              From match footage to
              <br />
              <Accent>Better performance.</Accent>
            </>
          )}
        </SectionHeading>

        <div className="relative w-full">
          {/* Connecting rule behind the step badges (2518:10333) */}
          <div className="absolute inset-x-[10%] top-[120px] hidden h-0.5 bg-[#3a3939] lg:block">
            <div className="h-0.5 w-24 bg-primary shadow-[0px_0px_15px_0px_rgba(255,212,0,0.5)]" />
          </div>

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-stretch lg:justify-center">
            {steps.map((step) => (
              <div key={step.step} className="flex min-w-0 flex-1 flex-col items-center">
                <div className="hidden h-[72px] w-12 flex-col items-start pb-6 lg:flex">
                  <span className="flex size-12 items-center justify-center rounded-full border border-[#3a3939] bg-[#201f1f] text-center text-xs font-bold uppercase leading-3 tracking-[1.2px] text-accent">
                    {step.step}
                  </span>
                </div>

                <article className="relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-xl border border-border bg-[#1c1b1b] p-5 lg:p-[25px]">
                  {/* Mobile counterpart to the badge above, attached to the card. */}
                  <span className="absolute right-4 top-4 z-[1] text-xs font-bold uppercase leading-3 tracking-[1.2px] text-subtle lg:hidden">
                    {step.step}
                  </span>
                  <div className="relative h-32 w-full overflow-hidden rounded-lg border border-[#3a3939] bg-background">
                    <StepVisual visual={step.visual} />
                  </div>
                  <h3 className="whitespace-pre-line pt-[11px] text-center sc-card-title text-accent">
                    {step.title}
                  </h3>
                  <p className="whitespace-pre-line text-center text-base leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StepVisual({ visual }: { visual: ProcessVisual }) {
  switch (visual) {
    /* 2518:10343 — play glyph over a part-filled scrub bar */
    case 'video':
      return (
        <div className="relative flex size-full items-center justify-center">
          <Image src="/images/figma/icon-play.svg" alt="" aria-hidden width={30} height={30} />
          <div className="absolute inset-0 bg-[linear-gradient(33.41deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_100%)]" />
          <div className="absolute inset-x-4 bottom-2 h-1 rounded bg-[#3a3939]">
            <div className="h-full w-1/3 rounded bg-primary" />
          </div>
        </div>
      )

    /* 2518:10362 — exported radar chart */
    case 'radar':
      return (
        <div className="relative flex size-full items-center justify-center">
          <div className="absolute inset-0 bg-[linear-gradient(146.59deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_100%)]" />
          <Image
            src="/images/figma/chart-radar.svg"
            alt=""
            aria-hidden
            width={110.835}
            height={105.18}
          />
        </div>
      )

    /* 2518:10376-10380 — four bars, the last two in brand yellow with glow */
    case 'bars':
      return (
        <div className="relative flex size-full items-end justify-center gap-2 px-px pb-[17px] pt-px">
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.5)] to-[rgba(0,0,0,0)]" />
          <div className="relative h-8 w-6 rounded-sm bg-[#3a3939]" />
          <div className="relative h-12 w-6 rounded-sm bg-[#3a3939]" />
          <div className="relative h-16 w-6 rounded-sm bg-[rgba(255,212,0,0.5)]">
            <div className="absolute -top-1 left-1/2 size-8 -translate-x-1/2 rounded-full bg-[rgba(255,212,0,0.2)] blur-[6px]" />
          </div>
          <div className="relative h-20 w-6 rounded-sm bg-primary shadow-[0px_0px_15px_0px_rgba(255,212,0,0.4)]" />
        </div>
      )

    /* 2518:10394-10397 — tactical board markers joined by a line */
    case 'tactical':
      return (
        <div className="relative size-full overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(-33.41deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0)_100%)]" />
          <Image
            src="/images/figma/tactical-line.svg"
            alt=""
            aria-hidden
            fill
            className="object-fill"
          />
          <span className="absolute left-8 top-8 size-4 rounded-full bg-primary shadow-[0px_0px_10px_0px_rgba(255,212,0,0.5)]" />
          <span className="absolute right-12 top-12 size-4 rounded-full border border-white" />
          <span className="absolute bottom-10 right-10 size-4 rounded-full bg-white" />
        </div>
      )
  }
}
