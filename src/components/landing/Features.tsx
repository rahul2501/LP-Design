import {
  Bot,
  Boxes,
  BadgePercent,
  LineChart,
  ShieldCheck,
  Workflow,
  Check,
  ArrowRight,
  TrendingUp,
  Plus,
} from "lucide-react"

export function Features() {
  return (
    <section id="features" className="border-b border-border/60 bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            Features
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Everything you need to <span className="italic text-primary">launch, retain, and scale</span> subscriptions.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            One opinionated platform that replaces a dozen point solutions—engineered to grow MRR.
          </p>
        </div>

        {/* ============ HERO FEATURE — full width ============ */}
        <article className="group relative mt-14 overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(65% 80% at 95% 50%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 60%)",
            }}
          />
          <div className="relative grid items-center gap-8 p-6 lg:grid-cols-[1fr_1.15fr] lg:p-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-xl bg-muted text-foreground/70">
                  <Bot className="size-5" />
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-primary">
                  Flagship · AI
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                Stop churn before it happens
              </h3>
              <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
                AI scores every subscriber in real time and auto-fires the right intervention up to 14 days before
                they'd churn—averaging a <span className="font-medium text-foreground">32% drop in churn</span> in
                the first quarter.
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
                {[
                  "Predictive churn scoring",
                  "Smart dunning recovery",
                  "Win-back sequences",
                  "Cohort-aware offers",
                ].map((b) => (
                  <li key={b} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-primary" strokeWidth={2.5} />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary transition hover:gap-2"
              >
                See how the model works
                <ArrowRight className="size-4" />
              </a>
            </div>

            {/* visual: churn chart with at-risk callouts */}
            <div className="rounded-xl border border-border bg-background/60 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                    Predicted churn
                  </div>
                  <div className="text-base font-semibold text-foreground">Next 14 days</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  <TrendingUp className="size-3" />
                  −32% vs last quarter
                </span>
              </div>
              <svg viewBox="0 0 480 140" className="mt-3 h-32 w-full">
                <defs>
                  <linearGradient id="churn-grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[40, 80, 120].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="480"
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    className="text-border"
                    strokeDasharray="3 4"
                  />
                ))}
                <path
                  d="M0,90 C40,94 80,100 120,96 C160,92 200,100 240,98 C280,96 320,102 360,100 C400,98 440,96 480,94"
                  stroke="oklch(0.7 0.02 240)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <path
                  d="M0,80 C40,68 80,60 120,56 C160,52 200,48 240,40 C280,34 320,28 360,22 C400,18 440,14 480,12 L480,160 L0,160 Z"
                  fill="url(#churn-grad)"
                  className="rp-rise"
                />
                <path
                  d="M0,80 C40,68 80,60 120,56 C160,52 200,48 240,40 C280,34 320,28 360,22 C400,18 440,14 480,12"
                  stroke="#6366F1"
                  strokeWidth="2"
                  fill="none"
                  className="rp-draw"
                />
                {[
                  { x: 120, y: 56, delay: "0s" },
                  { x: 260, y: 38, delay: "0.6s" },
                  { x: 400, y: 18, delay: "1.2s" },
                ].map((p, i) => (
                  <g key={i}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="7"
                      fill="#6366F1"
                      opacity="0.18"
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        animation: `rp-pulse-soft 2.6s ease-in-out ${p.delay} infinite`,
                      }}
                    />
                    <circle cx={p.x} cy={p.y} r="3.5" fill="#6366F1" />
                  </g>
                ))}
              </svg>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-px w-3" style={{ background: "#6366F1" }} /> Recurpay AI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-px w-3 border-t border-dashed border-foreground/40" /> Industry baseline
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: "#6366F1" }} /> Auto-intervention fired
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* ============ ROW 2 — three feature cards, equal-height ============ */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Build-a-box */}
          <article className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10">
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <Boxes className="size-5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Builder
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
              Build-A-Box & curated bundles
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              Drag-and-drop bundle builder with min/max rules, per-tier pricing and swap windows that customers
              can edit at any renewal.
            </p>
            <div className="mt-5">
              <div className="rounded-xl border border-border bg-muted/30 p-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-foreground">Your box · 5 of 6</span>
                  <span className="text-amber-700">$2 off at 6</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div className="h-full w-[83%] rounded-full" style={{ background: "#6366F1" }} />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {[
                    { c: "#6366F1", l: "Cleanser" },
                    { c: "#EC4899", l: "Serum" },
                    { c: "#F59E0B", l: "SPF" },
                    { c: "#0EA5E9", l: "Lip oil" },
                    { c: "#A855F7", l: "Mask" },
                    { c: "", l: "Add +", empty: true },
                  ].map((it, i) => (
                    <div
                      key={i}
                      className={`flex aspect-square items-center justify-center rounded-md text-[9px] font-medium ${
                        it.empty
                          ? "border border-dashed border-primary/40 bg-primary/5 text-primary"
                          : "text-white"
                      }`}
                      style={!it.empty ? { background: it.c } : undefined}
                    >
                      {it.empty ? <Plus className="size-3" /> : it.l}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Dynamic discounts */}
          <article className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10">
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <BadgePercent className="size-5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Pricing
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
              Dynamic, stackable discounts
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              Tier rewards by LTV, lifecycle stage, or cart value—Recurpay evaluates every rule at every renewal
              automatically.
            </p>
            <div className="mt-5 space-y-1.5">
              {[
                { tier: "Tier 1", req: "First renewal", off: "10%", w: "30%" },
                { tier: "Tier 2", req: "3 renewals", off: "15%", w: "55%", active: true },
                { tier: "Tier 3", req: "6 renewals", off: "20%", w: "75%" },
                { tier: "VIP", req: "12+ renewals", off: "25%", w: "100%" },
              ].map((t) => (
                <div
                  key={t.tier}
                  className={`rounded-lg border px-3 py-2 ${
                    t.active ? "border-foreground/30 bg-muted/40" : "border-border bg-background"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-semibold ${t.active ? "text-foreground" : "text-foreground"}`}>
                      {t.tier} · {t.req}
                    </span>
                    <span className="font-semibold text-foreground">{t.off} off</span>
                  </div>
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: t.w,
                        opacity: t.active ? 1 : 0.45,
                        background: "#6366F1",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Analytics */}
          <article className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10">
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <LineChart className="size-5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Insights
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
              Real-time revenue intelligence
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              MRR, LTV, retention cohorts and product-level attribution—drill from a churn spike straight to the
              SKU that caused it.
            </p>
            <div className="mt-5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "MRR", value: "$184K", delta: "+18%" },
                  { label: "LTV", value: "$412", delta: "+9%" },
                  { label: "Retention", value: "94%", delta: "+2.4pt" },
                ].map((k) => (
                  <div key={k.label} className="rounded-lg border border-border bg-muted/30 p-2.5">
                    <div className="text-[9px] font-medium uppercase tracking-widest text-muted-foreground">
                      {k.label}
                    </div>
                    <div className="mt-0.5 text-base font-semibold tracking-tight text-foreground">{k.value}</div>
                    <div className="inline-flex items-center gap-0.5 text-[9px] font-medium text-emerald-600">
                      <TrendingUp className="size-2.5" />
                      {k.delta}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] font-medium text-muted-foreground">Cohort retention</div>
                <div className="mt-1.5 grid grid-cols-6 gap-1">
                  {Array.from({ length: 18 }).map((_, i) => {
                    const intensity = Math.max(0.18, 1 - (i % 6) * 0.16)
                    return (
                      <div
                        key={i}
                        className="aspect-square rounded-[3px]"
                        style={{
                          background: `color-mix(in oklch, #6366F1 ${Math.round(intensity * 90)}%, white)`,
                        }}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* ============ ROW 3 — workflows + security/checkout ============ */}
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* No-code workflows — wide */}
          <article className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <Workflow className="size-5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Automation
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
              No-code lifecycle workflows
            </h3>
            <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
              Visual flows that fire on every subscription event, wired to Klaviyo, Postscript, Slack, Gorgias and
              120+ apps out of the box.
            </p>

            <div className="mt-5">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="flex items-center gap-2 overflow-x-auto">
                  {[
                    { label: "Payment failed", tone: "rose" },
                    { label: "Wait 24h", tone: "neutral" },
                    { label: "Retry card", tone: "primary" },
                    { label: "SMS · save 10%", tone: "primary" },
                    { label: "Recover ✓", tone: "emerald" },
                  ].map((n, i) => (
                    <div key={i} className="flex shrink-0 items-center gap-2">
                      <div
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium ${
                          n.tone === "rose"
                            ? "border-rose-200 bg-rose-50 text-rose-700"
                            : n.tone === "primary"
                              ? "border-primary/30 bg-muted text-foreground/70"
                              : n.tone === "emerald"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-border bg-background text-foreground"
                        }`}
                      >
                        {n.label}
                      </div>
                      {i < 4 && <ArrowRight className="size-3 shrink-0 text-muted-foreground" />}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                  <span>28 triggers</span>
                  <span>•</span>
                  <span>64 actions</span>
                  <span>•</span>
                  <span>120+ app destinations</span>
                  <span>•</span>
                  <span>Zero code</span>
                </div>
              </div>
            </div>
          </article>

          {/* Security card (single, fills column) */}
          <article className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10">
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                <ShieldCheck className="size-5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Trust
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">Bank-grade, by default</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              PCI-DSS L1, SOC 2 II, GDPR &amp; CCPA. Shopify tokenises card data natively—your compliance lift
              stays at zero.
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {["PCI-DSS L1", "SOC 2 II", "GDPR", "CCPA"].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-foreground"
                >
                  <Check className="size-3 text-primary" strokeWidth={2.5} />
                  {b}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
