import Image from "next/image"
import { features, qualityStats } from "./data"

export function Features() {
  return (
    <section id="features" className="relative border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div className="relative order-last aspect-[4/5] overflow-hidden rounded-2xl border border-border lg:order-first">
          <Image
            src="/images/team.png"
            alt="Athletes training during a session"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl border border-border bg-background/80 p-4 backdrop-blur">
            <p className="font-display text-2xl">FULL-SPECTRUM ANALYSIS</p>
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary">Live</span>
          </div>
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">Our approach</span>
          <h2 className="mt-3 font-display text-4xl leading-[0.95] text-balance md:text-6xl">
            WE DON&apos;T JUST COACH DIFFERENTLY
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Every player gets a complete performance picture — built from professional-grade video,
            data and human expertise.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-border">0{i + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg uppercase leading-tight">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Quality() {
  return (
    <section id="quality" className="relative border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">Scouting standard</span>
          <h2 className="mt-3 font-display text-4xl leading-[0.95] text-balance md:text-6xl">
            THE QUALITY OF OUR WORK
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Scouting-grade detail on every delivery — hard data combined with expert human insight.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/services.png"
              alt="Players reviewing performance analysis on a tablet"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Analyst Workspace v2.0
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-3">
              <StatBadge label="Pass Accuracy" value="94%" accent />
              <StatBadge label="Distance Covered" value="11.2 km" />
              <StatBadge label="Sprints" value="27" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {qualityStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-4 rounded-2xl border p-5 ${
                    stat.accent ? "border-primary bg-primary/10" : "border-border bg-card"
                  }`}
                >
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      stat.accent ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-3xl leading-none">{stat.value}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatBadge({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-4 py-2 backdrop-blur ${
        accent ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background/80"
      }`}
    >
      <p className="font-display text-xl leading-none">{value}</p>
      <p
        className={`mt-1 font-mono text-[9px] uppercase tracking-widest ${
          accent ? "text-primary-foreground/70" : "text-muted-foreground"
        }`}
      >
        {label}
      </p>
    </div>
  )
}
