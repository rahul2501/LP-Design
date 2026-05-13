import { AlertTriangle, Check, X } from "lucide-react"

export function Positioning() {
  const oldWay = [
    "Clunky portals customers can't navigate",
    "Hidden transaction fees eating margin",
    "Slow, scripted support tickets",
    "Limited bundling and gifting options",
    "Painful, multi-week migrations",
  ]
  const newWay = [
    "Beautifully branded, intuitive portal",
    "Transparent, flat platform pricing",
    "24/7 white-glove subscription experts",
    "Build bundles, swaps & gifts in minutes",
    "White-glove migration in under 24 hours",
  ]

  return (
    <section className="border-b border-border/60 bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <AlertTriangle className="size-3.5 text-amber-600" />
            Why brands are switching
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Recharge, Bold and Appstle are <span className="text-primary italic">holding you back</span>.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for the next generation of DTC. Recurpay replaces brittle, expensive subscription tools—Recharge,
            Bold, Appstle and Loop—with a single, intuitive platform that scales as you scale.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-rose-50 text-rose-600">
                <X className="size-4" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-widest text-rose-600">The old way</div>
                <div className="text-base font-semibold text-foreground">Recharge, Bold & Appstle</div>
              </div>
            </div>
            <ul className="mt-6 space-y-3.5 text-sm">
              {oldWay.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <X className="mt-0.5 size-4 shrink-0 text-rose-400" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl border border-primary/20 bg-background p-8 shadow-lg shadow-foreground/5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                background: "linear-gradient(180deg, color-mix(in oklch, var(--primary) 8%, transparent), transparent 40%)",
              }}
            />
            <div className="relative flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-muted text-foreground/70">
                <Check className="size-4" strokeWidth={2.5} />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-widest text-primary">The Recurpay way</div>
                <div className="text-base font-semibold text-foreground">Modern subscription OS</div>
              </div>
            </div>
            <ul className="relative mt-6 space-y-3.5 text-sm">
              {newWay.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
