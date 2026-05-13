import { Button } from "../../components/ui/button"
import { ArrowRight, Check } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-primary/20 bg-background p-10 shadow-xl shadow-foreground/5 sm:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 80% at 85% 15%, color-mix(in oklch, var(--primary) 18%, transparent), transparent 60%), radial-gradient(55% 80% at 0% 100%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 60%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              background:
                "linear-gradient(transparent 95%, color-mix(in oklch, var(--primary) 18%, transparent) 95%), linear-gradient(90deg, transparent 95%, color-mix(in oklch, var(--primary) 18%, transparent) 95%)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(70% 80% at 50% 30%, black, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(70% 80% at 50% 30%, black, transparent 75%)",
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                Ready when you are
              </span>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Start growing predictable
                <br />
                <span className="italic text-primary">subscription revenue</span> today.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Free forever to start. 24-hour white-glove migration. The modern subscription platform Shopify
                brands have been waiting for.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
                {["No coding required", "Cancel anytime", "Free migration"].map((p) => (
                  <li key={p} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-primary" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" className="h-12 px-5 text-base">
                  Install free on Shopify
                  <ArrowRight className="size-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-5 text-base">
                  Book a personalised demo
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Free plan available · No credit card required · Cancel anytime
              </p>
            </div>

            <div className="relative">
              <div className="grid gap-3 rounded-2xl border border-border bg-background p-5 shadow-sm">
                {[
                  { value: "10K+", label: "brands on Recurpay" },
                  { value: "$2.4B+", label: "subscription revenue processed" },
                  { value: "4.9/5", label: "Shopify App Store rating" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex items-baseline justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <div className="text-3xl font-semibold tracking-tight text-foreground">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
