import { Button } from "../../components/ui/button"
import { ArrowRight, Check, Play, Star, TrendingUp, Calendar, CreditCard, Package } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* soft background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in oklch, var(--primary) 12%, transparent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklch, var(--primary) 40%, transparent), transparent)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
        {/* Copy */}
        <div className="flex flex-col items-start">
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm transition hover:border-primary/40 hover:text-foreground"
          >
            <span className="rp-ring inline-flex size-1.5 rounded-full bg-primary" />
            New · AI-powered churn prevention is live
            <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </a>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            The <span className="italic text-primary">Shopify subscription app</span>
            <br />
            built for growing brands.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Turn one-time buyers into loyal subscribers—without the complexity. Recurpay is the conversion-first
            subscription platform for DTC brands on Shopify, with AI churn prevention, build-a-box, and a
            customer portal subscribers actually love.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 px-5 text-sm">
              Start free on Shopify
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-11 gap-2 px-5 text-sm">
              <Play className="size-3.5 fill-current" />
              Watch 2-min demo
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {["Free forever plan", "No coding required", "Migrate in 24 hours"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-5">
            <div className="flex -space-x-2">
              {["#6366F1", "#F59E0B", "#EC4899", "#0EA5E9"].map((c) => (
                <div
                  key={c}
                  className="size-9 rounded-full border-2 border-background"
                  style={{ background: `linear-gradient(135deg, ${c}, color-mix(in srgb, ${c} 60%, white))` }}
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
                <span className="ml-1.5 text-sm font-medium text-foreground">4.9/5</span>
              </div>
              <p className="text-xs text-muted-foreground">Trusted by 10,000+ Shopify brands</p>
            </div>
          </div>
        </div>

        {/* Product mockup */}
        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[2rem]"
            style={{
              background:
                "conic-gradient(from 120deg at 50% 50%, transparent, color-mix(in oklch, var(--primary) 18%, transparent), transparent 60%)",
              filter: "blur(40px)",
              opacity: 0.6,
            }}
          />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/5">
            {/* mock toolbar */}
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-rose-400/70" />
                <span className="size-2.5 rounded-full bg-amber-400/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <div className="rounded-md border border-border bg-background px-3 py-0.5 text-[11px] text-muted-foreground">
                app.recurpay.com/dashboard
              </div>
              <div className="size-5" />
            </div>

            {/* dashboard */}
            <div className="grid grid-cols-12 gap-4 p-5">
              <aside className="col-span-3 flex flex-col gap-1.5 text-[11px]">
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Workspace</div>
                {[
                  { label: "Dashboard", active: true },
                  { label: "Subscriptions" },
                  { label: "Customers" },
                  { label: "Bundles" },
                  { label: "Discounts" },
                  { label: "Analytics" },
                ].map((i) => (
                  <div
                    key={i.label}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                      i.active ? "bg-muted font-medium text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${i.active ? "bg-foreground/60" : "bg-border"}`} />
                    {i.label}
                  </div>
                ))}
              </aside>

              <div className="col-span-9 flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: TrendingUp, label: "MRR", value: "$184.2K", delta: "+18.4%", tone: "text-emerald-600" },
                    { icon: CreditCard, label: "Active subs", value: "8,412", delta: "+312", tone: "text-emerald-600" },
                    { icon: Calendar, label: "Churn", value: "2.1%", delta: "-0.6%", tone: "text-emerald-600" },
                  ].map(({ icon: Icon, label, value, delta, tone }) => (
                    <div key={label} className="rounded-lg border border-border bg-background p-3">
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Icon className="size-3" /> {label}
                        </span>
                        <span className={`font-medium ${tone}`}>{delta}</span>
                      </div>
                      <div className="mt-1 text-base font-semibold text-foreground">{value}</div>
                    </div>
                  ))}
                </div>

                {/* mini chart */}
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-muted-foreground">Recurring revenue</div>
                      <div className="text-sm font-semibold text-foreground">Last 30 days</div>
                    </div>
                    <div className="flex gap-1 text-[10px]">
                      {["7d", "30d", "90d"].map((d) => (
                        <span
                          key={d}
                          className={`rounded-md px-1.5 py-0.5 ${
                            d === "30d" ? "bg-foreground text-background" : "text-muted-foreground"
                          }`}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <svg viewBox="0 0 320 90" className="mt-2 h-20 w-full">
                    <defs>
                      <linearGradient id="grad-1" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,70 C30,60 50,55 70,52 C100,48 120,40 150,38 C180,36 200,30 230,24 C260,18 290,14 320,10 L320,90 L0,90 Z"
                      fill="url(#grad-1)"
                      className="rp-rise"
                    />
                    <path
                      d="M0,70 C30,60 50,55 70,52 C100,48 120,40 150,38 C180,36 200,30 230,24 C260,18 290,14 320,10"
                      stroke="#6366F1"
                      strokeWidth="1.8"
                      fill="none"
                      className="rp-draw"
                    />
                  </svg>
                </div>

                {/* latest subs */}
                <div className="rounded-lg border border-border bg-background">
                  <div className="flex items-center justify-between border-b border-border px-3 py-2 text-[11px]">
                    <span className="font-semibold text-foreground">Latest subscriptions</span>
                    <span className="text-muted-foreground">View all</span>
                  </div>
                  <ul className="divide-y divide-border text-[11px]">
                    {[
                      { name: "Maya R.", plan: "Coffee · Monthly", value: "$24.00", color: "#F59E0B" },
                      { name: "Jordan C.", plan: "Skin · Bi-weekly", value: "$38.50", color: "#6366F1" },
                      { name: "Priya S.", plan: "Vitamins · 30d", value: "$54.00", color: "#EC4899" },
                    ].map((r) => (
                      <li key={r.name} className="flex items-center justify-between px-3 py-2">
                        <div className="flex items-center gap-2">
                          <div
                            className="grid size-6 place-items-center rounded-full text-[10px] font-medium text-white"
                            style={{ background: r.color }}
                          >
                            {r.name[0]}
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{r.name}</div>
                            <div className="text-muted-foreground">{r.plan}</div>
                          </div>
                        </div>
                        <span className="font-medium text-foreground">{r.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* floating chips */}
          <div
            className="rp-float absolute -left-6 bottom-10 hidden rounded-xl border border-border bg-background p-3 shadow-xl shadow-foreground/5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-foreground/10 md:flex md:items-center md:gap-2.5"
            style={{ animationDelay: "0s" }}
          >
            <div className="grid size-8 place-items-center rounded-lg bg-muted text-foreground/70">
              <Package className="size-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-foreground">Bundle sold</div>
              <div className="text-[10px] text-muted-foreground">+$84 · 1 minute ago</div>
            </div>
          </div>
          <div
            className="rp-float-slow absolute -right-4 top-10 hidden rounded-xl border border-border bg-background p-3 shadow-xl shadow-foreground/5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-foreground/10 md:flex md:items-center md:gap-2.5"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="grid size-8 place-items-center rounded-lg bg-amber-100 text-amber-700">
              <Star className="size-4 fill-current" />
            </div>
            <div>
              <div className="text-xs font-semibold text-foreground">New 5-star review</div>
              <div className="text-[10px] text-muted-foreground">From Goodrays</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
