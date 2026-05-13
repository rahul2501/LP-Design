import { Star, Quote, ArrowRight } from "lucide-react"

const testimonials = [
  {
    quote:
      "Migrating from Recharge to Recurpay was the single highest-ROI decision we made last year. MRR is up 42% and churn dropped by a third. Their team handled the entire cut-over—8,000+ subscribers, zero failed renewals.",
    author: "Maya Robles",
    role: "Co-founder, Goodrays",
    niche: "Health & supplements · 8,412 subs migrated from Recharge",
    color: "#0e7d5e",
    metric: "+42% MRR",
  },
  {
    quote:
      "The customer portal alone is a game changer. Our CX team's ticket volume is down 60% because subscribers can finally self-serve.",
    author: "Jordan Castillo",
    role: "Head of Retention, Olipop",
    niche: "Food & beverage · 24,000+ active subscribers",
    color: "#1da37c",
    metric: "-60% tickets",
  },
  {
    quote:
      "Recurpay's bundle builder unlocked a $200K product line we couldn't ship anywhere else. The team felt like an extension of ours.",
    author: "Priya Shah",
    role: "VP Ecommerce, Heyday",
    niche: "Pet & petcare · $200K bundle launch in 6 weeks",
    color: "#2bc394",
    metric: "$200K launch",
  },
]

export function Testimonials() {
  return (
    <section id="customers" className="border-b border-border/60 bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Star className="size-3.5 fill-amber-500 text-amber-500" />
            Loved by founders & operators
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            The fastest-growing brands ship with Recurpay.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't take our word for it—here's what subscription teams say after switching.
          </p>

          {/* Top-of-section metrics */}
          <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            {[
              "10,000+ Shopify brands",
              "$2.4B+ in recurring revenue processed",
              "4.9 / 5 on the Shopify App Store",
            ].map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-medium text-foreground"
              >
                <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <article className="lg:col-span-2 lg:row-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-8 shadow-sm">
              <div>
                <Quote className="size-7 text-primary/40" />
                <p className="mt-4 text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                  &ldquo;{testimonials[0].quote}&rdquo;
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="grid size-11 place-items-center rounded-full text-white"
                    style={{
                      background: `linear-gradient(135deg, ${testimonials[0].color}, color-mix(in srgb, ${testimonials[0].color} 50%, white))`,
                    }}
                  >
                    <span className="text-sm font-semibold">
                      {testimonials[0].author
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{testimonials[0].author}</div>
                    <div className="text-xs text-muted-foreground">{testimonials[0].role}</div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">{testimonials[0].niche}</div>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground">
                  {testimonials[0].metric}
                </span>
              </div>
            </div>
          </article>

          {testimonials.slice(1).map((t) => (
            <article
              key={t.author}
              className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-foreground/10"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="grid size-8 place-items-center rounded-full text-white"
                    style={{
                      background: `linear-gradient(135deg, ${t.color}, color-mix(in srgb, ${t.color} 50%, white))`,
                    }}
                  >
                    <span className="text-[11px] font-semibold">
                      {t.author
                        .split(" ")
                        .map((p) => p[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">{t.author}</div>
                    <div className="text-[11px] text-muted-foreground">{t.role}</div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground">{t.niche}</div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-foreground">{t.metric}</span>
              </div>
            </article>
          ))}
        </div>

        {/* View all reviews link */}
        <div className="mt-8 text-center">
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all duration-200 hover:gap-2"
          >
            View all 1,200+ reviews on the Shopify App Store
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* metrics strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {[
            { value: "10K+", label: "Shopify brands" },
            { value: "$2.4B+", label: "Processed annually" },
            { value: "32%", label: "Avg. churn reduction" },
            { value: "4.9/5", label: "Shopify rating" },
          ].map((s) => (
            <div key={s.label} className="bg-background p-6 text-center">
              <div className="text-3xl font-semibold tracking-tight text-foreground">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
