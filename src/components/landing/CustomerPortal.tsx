import { Check, CalendarClock, RotateCw, Palette, Smartphone } from "lucide-react"
import { Button } from "../../components/ui/button"

const points = [
  {
    icon: Palette,
    title: "Perfectly on-brand",
    body: "Custom themes, fonts and CSS overrides—your portal feels like a continuation of your storefront.",
  },
  {
    icon: CalendarClock,
    title: "Self-serve schedule control",
    body: "Customers can skip, swap, pause, gift or reschedule deliveries without ever opening a ticket.",
  },
  {
    icon: RotateCw,
    title: "One-tap reactivations",
    body: "Smart win-back flows resurface paused subscribers with tailored offers right inside the portal.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first by default",
    body: "Lightning-fast, accessible UI that converts on every device—including the customer's pocket.",
  },
]

export function CustomerPortal() {
  return (
    <section className="border-b border-border/60 bg-background py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            Customer portal
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            A portal customers <span className="italic text-primary">actually love</span> using.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            The highest-rated subscription portal on Shopify—beautiful by default, infinitely customisable,
            engineered to convert every interaction into retention.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-foreground/70">
                  <Icon className="size-3.5" />
                </span>
                <span className="text-[13px] font-medium text-foreground">{title}</span>
              </li>
            ))}
          </ul>

          <figure className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-full text-white"
              style={{ background: "linear-gradient(135deg, #6366F1, #EC4899)" }}
            >
              <span className="text-[11px] font-semibold">JC</span>
            </span>
            <blockquote className="text-[13px] leading-relaxed text-foreground">
              &ldquo;Support tickets dropped <span className="font-semibold text-foreground">60%</span> in the
              first month.&rdquo;{" "}
              <span className="text-muted-foreground">— Jordan Castillo, Olipop</span>
            </blockquote>
          </figure>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 px-5">Explore portal</Button>
            <Button size="lg" variant="outline" className="h-11 px-5">
              See a live example
            </Button>
          </div>
        </div>

        {/* Portal mockup */}
        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2rem]"
            style={{
              background: "radial-gradient(60% 50% at 50% 30%, color-mix(in oklch, var(--primary) 18%, transparent), transparent 70%)",
              filter: "blur(20px)",
            }}
          />

          <div className="relative overflow-hidden rounded-[28px] border border-border bg-card shadow-2xl shadow-foreground/5">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2">
                <div className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
                  <span className="text-[10px] font-bold">B</span>
                </div>
                <span className="text-sm font-semibold text-foreground">Blume · Member portal</span>
              </div>
              <div className="hidden gap-5 text-xs text-muted-foreground sm:flex">
                <span>Shop</span>
                <span>Account</span>
                <span className="text-foreground">Subscriptions</span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Hey Olivia 👋</div>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">Your next box</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
                  <span className="rp-ring inline-flex size-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-border bg-background p-4">
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-xl"
                    style={{
                      background: "linear-gradient(135deg, #FBCFE8, #FDE68A)",
                    }}
                  >
                    <span className="text-xs font-semibold text-rose-700">SP</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-foreground">Skin Plus · Monthly</span>
                      <span className="font-semibold text-foreground">$54.00</span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Ships in 6 days · Sept 19</div>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
                      {["Cleanser", "Serum", "SPF 50"].map((t) => (
                        <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2 text-[11px]">
                  {[
                    { label: "Skip", style: "border border-border bg-background hover:border-primary/40 hover:bg-primary/5 hover:text-primary" },
                    { label: "Swap", style: "border border-border bg-background hover:border-primary/40 hover:bg-primary/5 hover:text-primary" },
                    { label: "Pause", style: "border border-border bg-background hover:border-primary/40 hover:bg-primary/5 hover:text-primary" },
                    { label: "Gift", style: "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md hover:shadow-foreground/10" },
                  ].map((b) => (
                    <button
                      key={b.label}
                      className={`rounded-md py-1.5 font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 ${b.style}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rp-float-slow mt-4 rounded-2xl border border-dashed border-border bg-muted/40 p-4">
                <div className="flex items-start gap-3">
                  <div className="grid size-8 place-items-center rounded-lg bg-amber-100 text-amber-700">
                    <Check className="size-4" strokeWidth={2.5} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Add a one-time treat?</div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Members save 20% on lip oil. Auto-removed after next box.
                    </p>
                  </div>
                  <button className="ml-auto rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-foreground/10">
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
