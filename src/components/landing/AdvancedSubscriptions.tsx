import { Button } from "../../components/ui/button"
import { ArrowRight, Boxes, Repeat, Tag, Sparkles } from "lucide-react"

const tiles = [
  {
    icon: Boxes,
    title: "Build-A-Box",
    desc: "Drag-and-drop box builder with min/max rules, swap windows and per-tier pricing.",
  },
  {
    icon: Repeat,
    title: "Smart frequency",
    desc: "Recommend ideal cadence per SKU and let customers pause, snooze or sync deliveries.",
  },
  {
    icon: Tag,
    title: "Cart-time discounts",
    desc: "Stackable promos, tiered loyalty, and dynamic LTV-aware offers across every renewal.",
  },
  {
    icon: Sparkles,
    title: "Member-only drops",
    desc: "Gate exclusive products, early access launches and surprise gifts behind subscriptions.",
  },
]

export function AdvancedSubscriptions() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background py-24">
      <div
        aria-hidden
        className="absolute inset-0 -z-0 opacity-60"
        style={{
          background:
            "radial-gradient(70% 60% at 85% 20%, color-mix(in oklch, var(--primary) 14%, transparent), transparent 60%), radial-gradient(50% 40% at 10% 95%, color-mix(in oklch, var(--primary) 10%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-muted-foreground/40" />
              Advanced subscriptions
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Flexible enough for the
              <br />
              <span className="italic text-primary">most ambitious brands</span>.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Mix and match subscription models, bundles and lifecycle rules without writing a single line of code.
              Recurpay scales from 100 to 1,000,000 active subscribers.
            </p>
          </div>
          <Button size="lg" className="h-11 px-5">
            Explore advanced features
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:-translate-y-px hover:shadow-lg hover:shadow-foreground/10"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        {/* model strip */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
          <div className="grid grid-cols-2 divide-x divide-border md:grid-cols-4">
            {[
              { label: "Subscribe & save", value: "Up to 30% off" },
              { label: "Prepaid plans", value: "3 · 6 · 12 mo" },
              { label: "Curated boxes", value: "Surprise drops" },
              { label: "Memberships", value: "Tiered perks" },
            ].map((m) => (
              <div key={m.label} className="p-5">
                <div className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">{m.label}</div>
                <div className="mt-1 text-lg font-semibold text-foreground">{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href="#features"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition hover:gap-2"
          >
            See all features
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
