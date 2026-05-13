import { Check, Minus, X } from "lucide-react"

const rows = [
  { feature: "Transparent flat pricing", recurpay: "yes", recharge: "no", appstle: "partial", bold: "no" },
  { feature: "AI churn prediction", recurpay: "yes", recharge: "no", appstle: "no", bold: "no" },
  { feature: "Drag-and-drop build-a-box", recurpay: "yes", recharge: "partial", appstle: "yes", bold: "partial" },
  { feature: "White-glove 24/7 support", recurpay: "yes", recharge: "partial", appstle: "no", bold: "no" },
  { feature: "Headless / Hydrogen ready", recurpay: "yes", recharge: "yes", appstle: "no", bold: "partial" },
  { feature: "Free migration in <24h", recurpay: "yes", recharge: "no", appstle: "partial", bold: "no" },
  { feature: "Shopify Checkout Extensibility", recurpay: "yes", recharge: "yes", appstle: "yes", bold: "yes" },
  { feature: "Native rewards & gifting", recurpay: "yes", recharge: "no", appstle: "partial", bold: "no" },
]

function Cell({ value }: { value: string }) {
  if (value === "yes") {
    return (
      <div className="flex items-center justify-center">
        <span className="grid size-7 place-items-center rounded-full bg-muted text-foreground/70">
          <Check className="size-4" strokeWidth={2.5} />
        </span>
      </div>
    )
  }
  if (value === "partial") {
    return (
      <div className="flex items-center justify-center">
        <span className="grid size-7 place-items-center rounded-full bg-amber-100 text-amber-700">
          <Minus className="size-4" strokeWidth={2.5} />
        </span>
      </div>
    )
  }
  return (
    <div className="flex items-center justify-center">
      <span className="grid size-7 place-items-center rounded-full bg-rose-50 text-rose-500">
        <X className="size-4" strokeWidth={2.5} />
      </span>
    </div>
  )
}

export function Comparison() {
  return (
    <section className="border-b border-border/60 bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            How we stack up
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Switching from Recharge or Bold? <span className="italic text-primary">Here's exactly how we compare.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We benchmarked Recurpay against the three most-used subscription apps on Shopify—Recharge, Appstle and
            Bold. Same Shopify store, same dataset. Here's the receipt.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-center bg-background text-sm">
            {/* Header */}
            <div className="border-b border-border px-5 py-4 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
              Capability
            </div>
            <div className="border-b border-border bg-primary/5 px-5 py-4 text-center">
              <div className="text-[11px] font-medium uppercase tracking-widest text-primary">Best in class</div>
              <div className="mt-0.5 text-sm font-semibold text-foreground">Recurpay</div>
            </div>
            <div className="border-b border-border px-5 py-4 text-center text-sm font-medium text-muted-foreground">
              Recharge
            </div>
            <div className="border-b border-border px-5 py-4 text-center text-sm font-medium text-muted-foreground">
              Appstle
            </div>
            <div className="border-b border-border px-5 py-4 text-center text-sm font-medium text-muted-foreground">
              Bold
            </div>

            {rows.map((row, i) => (
              <div
                key={row.feature}
                className={`contents text-sm ${i % 2 ? "[&>*]:bg-muted/30" : ""}`}
              >
                <div className="border-b border-border px-5 py-3.5 font-medium text-foreground">
                  {row.feature}
                </div>
                <div className="border-b border-border bg-primary/[0.04] px-5 py-3.5">
                  <Cell value={row.recurpay} />
                </div>
                <div className="border-b border-border px-5 py-3.5">
                  <Cell value={row.recharge} />
                </div>
                <div className="border-b border-border px-5 py-3.5">
                  <Cell value={row.appstle} />
                </div>
                <div className="border-b border-border px-5 py-3.5">
                  <Cell value={row.bold} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-primary/15" /> Full support
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-amber-200" /> Partial / add-on
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-rose-200" /> Not available
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
