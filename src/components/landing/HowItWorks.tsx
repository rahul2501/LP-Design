import {
  ArrowRight,
  Check,
  Download,
  Rocket,
  Settings2,
  Sparkles,
} from "lucide-react"
import { Button } from "../../components/ui/button"

const steps = [
  {
    label: "01",
    icon: Download,
    title: "Install in one click",
    body: "Add Recurpay from the Shopify App Store. No code, no theme edits, no checkout rewrites—we ship a Shopify-native app.",
    eta: "Under 2 minutes",
    bullets: ["Auto-detects your theme", "Shopify Checkout Extensibility", "Works on any plan"],
  },
  {
    label: "02",
    icon: Settings2,
    title: "Configure your first plan",
    body: "Pick the products that subscribe-and-save, set frequencies, and brand the customer portal with your fonts, colours and copy.",
    eta: "Under 20 minutes",
    bullets: ["Guided plan builder", "Brand-matching portal", "Discount & shipping rules"],
  },
  {
    label: "03",
    icon: Rocket,
    title: "Go live & start growing",
    body: "Flip the switch. Your first subscriber can check out the same day. Recurpay's AI immediately starts protecting MRR with churn-prevention flows.",
    eta: "Same day",
    bullets: ["AI churn prevention on", "Analytics streaming", "24/7 expert support"],
  },
]

export function HowItWorks() {
  return (
    <section className="border-b border-border/60 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            How it works
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            From install to live in <span className="italic text-primary">under 30 minutes</span>.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three steps. No engineers, no agencies, no theme rewrites. The average Recurpay brand ships their first
            subscription product the same afternoon they install.
          </p>
        </div>

        {/* Steps */}
        <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* horizontal connector */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-12 top-10 hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in oklch, var(--primary) 50%, transparent), color-mix(in oklch, var(--primary) 20%, transparent))",
            }}
          />

          {steps.map(({ label, icon: Icon, title, body, eta, bullets }, i) => (
            <li
              key={label}
              className="group/step relative flex flex-col gap-3 rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/10"
            >
              <div className="flex items-center gap-3">
                <span className="relative z-10 grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-foreground/10 transition-all duration-300 ease-out group-hover/step:-rotate-3 group-hover/step:scale-110 group-hover/step:shadow-lg group-hover/step:shadow-foreground/10">
                  <Icon className="size-5" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-widest text-primary">
                  Step {label}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{body}</p>

              <div className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary">
                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                {eta}
              </div>

              <ul className="mt-2 space-y-1.5 text-[12px] text-foreground/80">
                {bullets.map((b) => (
                  <li key={b} className="inline-flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-primary" strokeWidth={2.5} />
                    {b}
                  </li>
                ))}
              </ul>

              {/* step number watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-4 top-3 text-[60px] font-bold leading-none text-primary/10"
              >
                {i + 1}
              </span>
            </li>
          ))}
        </ol>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="h-11 px-5">
            Install free on Shopify
            <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" className="h-11 px-5">
            Watch a 2-minute walkthrough
          </Button>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          No credit card · 14-day money-back guarantee · Free white-glove setup on Pro
        </p>
      </div>
    </section>
  )
}
