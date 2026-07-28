import Image from 'next/image'
import { Accent, SectionHeading } from './section-heading'
import { credentials } from './data'

/*
 * Figma: Who's Behind Smart Coaching (2518:10727).
 * Frame is scaled 1.02x in the file; values below are the rendered sizes.
 * Cards use a lighter surface (#2a2a2a) than the rest of the page.
 */
export function About() {
  return (
    <section id="about" className="flex justify-center bg-background">
      <div className="sc-container flex flex-col items-center gap-[65.3px] py-[90px]">
        <header className="flex w-full flex-col items-center gap-[23.26px]">
          <SectionHeading
            align="center"
            className="text-[73.46px] leading-[73.46px] tracking-[1.47px]"
          >
            Who&apos;s <Accent>Behind It</Accent>
          </SectionHeading>
          <p className="max-w-[663px] text-center text-[18.37px] leading-[29.38px] text-muted-foreground">
            Smart Coaching is led by experienced UEFA-qualified coaches, performance analysts and
            sports specialists dedicated to helping players reach elite levels through professional
            football analysis.
          </p>
        </header>

        <div className="flex w-full flex-col items-stretch justify-center gap-[48.97px] lg:flex-row">
          {/* Left: analysts image (2518:10735) */}
          <div className="relative min-h-[510px] flex-1 overflow-hidden rounded-[24.49px] border-[1.02px] border-[rgba(229,226,225,0.1)] bg-[#1c1b1b] shadow-[0px_0px_40.8px_0px_rgba(0,0,0,0.5)]">
            <Image
              src="/images/figma/about-analysts.jpg"
              alt="Performance analysts reviewing tactical data on multiple screens in a coaching room"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[24.49px] shadow-[inset_0px_0px_0px_1.02px_rgba(255,255,255,0.1)]" />
          </div>

          {/* Right: credential cards + callout (2518:10738) */}
          <div className="flex flex-1 flex-col gap-[24.49px]">
            {credentials.map((item) => (
              <article
                key={item.title}
                className="flex gap-[16.32px] rounded-[12.24px] border-[1.02px] border-[rgba(229,226,225,0.1)] bg-[#2a2a2a] p-[25.51px]"
              >
                <span className="flex size-[40.81px] shrink-0 items-center justify-center rounded-full border-[1.02px] border-[rgba(229,226,225,0.05)] bg-surface">
                  <Image
                    src={item.icon.src}
                    alt=""
                    aria-hidden
                    width={item.icon.width}
                    height={item.icon.height}
                  />
                </span>
                <div className="flex flex-col gap-[8.16px]">
                  <h3 className="text-[12.24px] font-bold leading-[12.24px] tracking-[0.61px] text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[16.32px] leading-[24.49px] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}

            <div className="relative mt-[16.32px] overflow-hidden rounded-[16.32px] border-[1.02px] border-[rgba(229,226,225,0.05)] bg-[#1a1a1a] px-[33.67px] pb-[33.67px] pt-[32.65px]">
              <h4 className="font-display text-[32.65px] uppercase leading-[39.18px] tracking-[0.82px] text-foreground">
                Professional Experience
              </h4>
              <p className="mt-[16.32px] text-[16.32px] leading-[26.53px] text-muted-foreground">
                Our team combines coaching, performance analysis and sports science to deliver
                structured player development built on proven methodologies.
              </p>
              {/* Decorative glow (2518:10790) */}
              <div className="pointer-events-none absolute -right-16 -top-16 size-[130.6px] rounded-full bg-[rgba(255,212,0,0.05)] blur-[20.4px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
