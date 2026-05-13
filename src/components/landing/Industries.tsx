import { Coffee, Leaf, Dog, Sparkles, FlaskConical, Shirt } from "lucide-react"

const industries = [
  {
    icon: Coffee,
    title: "Coffee & Beverage",
    body: "Pre-grind preferences, frequency swaps, and one-tap pause keep coffee subscribers caffeinated and loyal.",
    proof: "Used by Mighty Missouri Coffee Co. · +38% retention",
    accent: "from-amber-100 to-orange-100",
    iconBg: "bg-amber-200/60 text-amber-700",
  },
  {
    icon: Sparkles,
    title: "Beauty & Skincare",
    body: "Routine builders, refill detection and gift-with-renewal flows that lift repeat purchases by 38%.",
    proof: "Used by Blume · 2-week launch · +38% repeat",
    accent: "from-pink-100 to-rose-100",
    iconBg: "bg-pink-200/60 text-pink-700",
  },
  {
    icon: FlaskConical,
    title: "Health & Supplements",
    body: "Dose-aware schedules, age-gating and HIPAA-aware data handling for vitamins, peptides and gummies.",
    proof: "Used by Goodrays · +42% MRR in 90 days",
    accent: "from-emerald-100 to-teal-100",
    iconBg: "bg-emerald-200/60 text-emerald-700",
  },
  {
    icon: Dog,
    title: "Pet & Petcare",
    body: "Multi-pet households, weight-based portions and breed-specific bundles that scale with your pack.",
    proof: "Used by Heyday Pet Co. · 12,400 active subs",
    accent: "from-sky-100 to-cyan-100",
    iconBg: "bg-sky-200/60 text-sky-700",
  },
  {
    icon: Leaf,
    title: "Food & Snacks",
    body: "Tasting boxes, surprise drops and seasonal collections shoppers can swap right from their portal.",
    proof: "Used by Olipop · −60% support tickets",
    accent: "from-lime-100 to-green-100",
    iconBg: "bg-lime-200/60 text-lime-700",
  },
  {
    icon: Shirt,
    title: "Apparel & Lifestyle",
    body: "Size profiles, capsule drops and member-only product access for premium fashion subscriptions.",
    proof: "Used by Fervor · $200K membership launch",
    accent: "from-violet-100 to-indigo-100",
    iconBg: "bg-violet-200/60 text-violet-700",
  },
]

export function Industries() {
  return (
    <section id="industries" className="border-b border-border/60 bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            Built for your vertical
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            One platform. Every category.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From cold brew to peptides, Recurpay ships category-aware workflows that out-perform generic
            subscription tools on day one.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ icon: Icon, title, body, proof, accent, iconBg }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/10"
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-60 blur-2xl ${accent}`}
              />
              <div
                className={`relative grid size-11 place-items-center rounded-xl transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 ${iconBg}`}
              >
                <Icon className="size-5" />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold text-foreground">{title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur">
                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                {proof}
              </div>
              <a
                href="#"
                className="relative mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-all duration-200 group-hover:gap-2"
              >
                See playbook
                <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
