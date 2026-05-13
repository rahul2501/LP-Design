import { ArrowRight, Check } from "lucide-react"
import { Button } from "../../components/ui/button"

export function MigrationBand() {
  return (
    <section className="bg-background py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-foreground px-8 py-7 text-background sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 100% at 90% 50%, color-mix(in oklch, var(--primary) 50%, transparent), transparent 60%), radial-gradient(60% 100% at 0% 50%, color-mix(in oklch, var(--primary) 25%, transparent), transparent 60%)",
              opacity: 0.55,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              background:
                "linear-gradient(transparent 95%, rgba(255,255,255,0.4) 95%), linear-gradient(90deg, transparent 95%, rgba(255,255,255,0.4) 95%)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur">
                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                Switching offer
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Already on Recharge or Bold?{" "}
                <span className="italic text-primary">We'll move you over for free.</span>
              </h3>
              <p className="mt-2 max-w-xl text-sm text-white/70">
                Our migration squad imports your subscribers, plans and payment tokens in under 24 hours—at no cost.
                We'll even pay out the rest of your current contract.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-white/80">
                {[
                  "$0 migration fee",
                  "We pay your remaining contract",
                  "<24h cut-over",
                  "Zero failed renewals",
                ].map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5">
                    <Check className="size-3.5 text-primary" strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start gap-2 md:items-end">
              <Button
                size="lg"
                className="h-11 bg-primary px-5 text-base text-primary-foreground hover:bg-primary/90"
              >
                Plan my free migration
                <ArrowRight className="size-4" />
              </Button>
              <span className="text-[11px] text-white/55">Talk to a migration engineer · ~15 min call</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
