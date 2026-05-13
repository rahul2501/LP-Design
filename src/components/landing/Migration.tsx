import { Button } from "../../components/ui/button"
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  CreditCard,
  Database,
  PackageCheck,
  Plug,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react"

const steps = [
  {
    day: "Day 0",
    title: "Connect & audit",
    body: "We connect to Recharge / Loop, audit subscriptions and surface any data hygiene issues before import.",
    icon: Plug,
  },
  {
    day: "Day 0.5",
    title: "Mirror import",
    body: "Subscriptions, customers, payment methods and discount stacks copy into a Recurpay sandbox for validation.",
    icon: Database,
  },
  {
    day: "Day 1",
    title: "Billing sign-off",
    body: "Your team signs off on a renewal-by-renewal preview. Recurpay reconciles renewal dates and prepaid credits.",
    icon: ClipboardCheck,
  },
  {
    day: "Day 1",
    title: "Live cut-over",
    body: "We flip the switch outside business hours. Customers never see a thing—next renewal fires on Recurpay.",
    icon: Sparkles,
  },
]

export function Migration() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 60% at 90% 10%, color-mix(in oklch, var(--primary) 10%, transparent), transparent 60%), radial-gradient(50% 50% at 5% 90%, color-mix(in oklch, var(--primary) 8%, transparent), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            Migration
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Switch in <span className="italic text-primary">24 hours</span>, not 24 days.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our migration squad has moved 4,300+ Shopify brands off legacy subscription apps with zero downtime,
            zero data loss and zero charge to you.
          </p>
        </div>

        {/* Process + UI mockup */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          {/* Process timeline */}
          <div className="relative rounded-2xl border border-border bg-background p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                  Your migration playbook
                </div>
                <div className="text-base font-semibold text-foreground">Four-step, white-glove process</div>
              </div>
              <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                Avg. 22h end-to-end
              </span>
            </div>

            <ol className="relative mt-7 space-y-6 pl-1">
              {/* connector line */}
              <span
                aria-hidden
                className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent"
              />
              {steps.map((s, i) => {
                const Icon = s.icon
                return (
                  <li key={s.title} className="relative flex gap-4">
                    <div className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground/70 shadow-sm">
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1 pt-1">
                      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                        Step {i + 1} · {s.day}
                      </div>
                      <h3 className="mt-0.5 text-sm font-semibold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{s.body}</p>
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <Button size="lg" className="h-10 px-4">
                Plan my migration
                <ArrowRight className="size-4" />
              </Button>
              <span className="text-xs text-muted-foreground">Free · we even pay your remaining Recharge contract</span>
            </div>
          </div>

          {/* Migration UI mockup */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2rem]"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 40%, color-mix(in oklch, var(--primary) 16%, transparent), transparent 70%)",
                filter: "blur(28px)",
              }}
            />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/5">
              {/* toolbar */}
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-rose-400/70" />
                  <span className="size-2.5 rounded-full bg-amber-400/70" />
                  <span className="size-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="rounded-md border border-border bg-background px-3 py-0.5 text-[11px] text-muted-foreground">
                  app.recurpay.com/migrate
                </div>
                <div className="size-5" />
              </div>

              <div className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                      Migration
                    </div>
                    <h3 className="mt-0.5 text-base font-semibold text-foreground">
                      Recharge → Recurpay
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">Source: Recharge · Initiated 14h ago</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700">
                    <span className="size-1.5 animate-pulse rounded-full bg-amber-500" />
                    Running · 78%
                  </span>
                </div>

                {/* Overall progress */}
                <div className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <span className="text-foreground">Overall progress</span>
                    <span className="text-muted-foreground">12,408 of 15,902 records</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-border">
                    <div className="rp-shimmer h-full rounded-full" style={{ width: "78%" }} />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
                    <div className="rounded-md border border-border bg-background py-1.5">
                      <div className="text-sm font-semibold text-foreground">22h</div>
                      <div className="text-muted-foreground">ETA total</div>
                    </div>
                    <div className="rounded-md border border-border bg-background py-1.5">
                      <div className="text-sm font-semibold text-foreground">0</div>
                      <div className="text-muted-foreground">Failed</div>
                    </div>
                    <div className="rounded-md border border-border bg-background py-1.5">
                      <div className="text-sm font-semibold text-emerald-600">100%</div>
                      <div className="text-muted-foreground">Billing safe</div>
                    </div>
                  </div>
                </div>

                {/* Job rows */}
                <div className="mt-4 overflow-hidden rounded-xl border border-border bg-background">
                  <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                    <span>Records</span>
                    <span>Status</span>
                  </div>
                  <ul className="divide-y divide-border text-[12px]">
                    {[
                      {
                        icon: UserRound,
                        label: "Customers",
                        meta: "8,412 / 8,412",
                        status: "done",
                      },
                      {
                        icon: CreditCard,
                        label: "Payment methods",
                        meta: "8,236 / 8,412",
                        status: "done",
                      },
                      {
                        icon: PackageCheck,
                        label: "Active subscriptions",
                        meta: "5,604 / 5,604",
                        status: "done",
                      },
                      {
                        icon: ClipboardCheck,
                        label: "Renewal schedule",
                        meta: "3,890 / 5,604",
                        status: "running",
                        progress: "69%",
                      },
                      {
                        icon: Sparkles,
                        label: "Discount rules",
                        meta: "Queued",
                        status: "queued",
                      },
                    ].map((row) => {
                      const Icon = row.icon
                      return (
                        <li key={row.label} className="flex items-center justify-between px-4 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`grid size-7 place-items-center rounded-md ${
                                row.status === "done"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : row.status === "running"
                                    ? "bg-muted text-foreground/70"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              <Icon className="size-3.5" />
                            </span>
                            <div className="min-w-0">
                              <div className="font-medium text-foreground">{row.label}</div>
                              <div className="text-[10px] text-muted-foreground">{row.meta}</div>
                            </div>
                          </div>
                          {row.status === "done" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              <Check className="size-3" strokeWidth={3} />
                              Done
                            </span>
                          )}
                          {row.status === "running" && (
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-border">
                                <div
                                  className="h-full rounded-full"
                                  style={{ width: row.progress, background: "#6366F1" }}
                                />
                              </div>
                              <span className="text-[10px] font-medium text-foreground/70">{row.progress}</span>
                            </div>
                          )}
                          {row.status === "queued" && (
                            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                              Queued
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>

                {/* Footer note */}
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-[11px] text-emerald-800">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0" />
                  <p>
                    No customer-facing change while migrating. Renewals continue to fire on Recharge until cut-over
                    completes—then Recurpay takes over automatically.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating chip */}
            <div className="rp-float absolute -left-4 top-12 hidden rounded-xl border border-border bg-background p-3 shadow-xl shadow-foreground/5 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-foreground/10 md:flex md:items-center md:gap-2.5">
              <div className="grid size-8 place-items-center rounded-lg bg-muted text-foreground/70">
                <UserRound className="size-4" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">Your CSM · Priya</div>
                <div className="text-[10px] text-muted-foreground">Replied 2 min ago</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom proof strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-primary" strokeWidth={2.5} />
            4,300+ brands migrated
          </span>
          <span className="size-1 rounded-full bg-border" />
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-primary" strokeWidth={2.5} />
            Avg. 22-hour cut-over
          </span>
          <span className="size-1 rounded-full bg-border" />
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-primary" strokeWidth={2.5} />
            We pay your remaining contract
          </span>
          <span className="size-1 rounded-full bg-border" />
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-primary" strokeWidth={2.5} />
            $0 to migrate
          </span>
        </div>
      </div>
    </section>
  )
}
