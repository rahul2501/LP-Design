import { Button } from "../../components/ui/button"
import { ArrowRight, Plug } from "lucide-react"

const integrations = [
  { name: "Shopify", glyph: "S", color: "#95BF47" },
  { name: "Klaviyo", glyph: "K", color: "#202020" },
  { name: "Gorgias", glyph: "G", color: "#1A1A2E" },
  { name: "Postscript", glyph: "Ps", color: "#FF4D2A" },
  { name: "Attentive", glyph: "A", color: "#FFD400" },
  { name: "Yotpo", glyph: "Y", color: "#0042E4" },
  { name: "Stamped", glyph: "St", color: "#1E1F4B" },
  { name: "Triple Whale", glyph: "🐋", color: "#7C3AED" },
  { name: "Rebuy", glyph: "Rb", color: "#FF7E5F" },
  { name: "Recharge", glyph: "Rc", color: "#3F2B96" },
  { name: "Loop", glyph: "L", color: "#0AA5A5" },
  { name: "Okendo", glyph: "Ok", color: "#FF7A00" },
  { name: "Loyalty Lion", glyph: "Ll", color: "#FFC32B" },
  { name: "Smile", glyph: "☺", color: "#FF6B6B" },
  { name: "Zapier", glyph: "Z", color: "#FF4A00" },
  { name: "Razorpay", glyph: "Rz", color: "#0C2451" },
]

function LogoChip({ i }: { i: (typeof integrations)[number] }) {
  return (
    <div className="group/chip flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background px-3.5 py-2 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md hover:shadow-foreground/10">
      <span
        className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white shadow-sm transition-transform duration-300 group-hover/chip:-rotate-3 group-hover/chip:scale-110"
        style={{ background: i.color }}
      >
        {i.glyph}
      </span>
      <span className="whitespace-nowrap text-xs font-medium text-foreground transition group-hover/chip:text-primary">
        {i.name}
      </span>
    </div>
  )
}

export function Integrations() {
  return (
    <section id="integrations" className="border-b border-border/60 bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Plug className="size-3.5 text-primary" />
            Integrations
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Plays well with <span className="italic text-primary">your entire stack</span>.
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Native, two-way sync with <span className="font-medium text-foreground">Razorpay, Stripe, Klaviyo,
            Gorgias, Zapier, Postscript, Yotpo</span> and 120+ more—across email, SMS, reviews, loyalty and BI.
          </p>
        </div>

        {/* Marquee */}
        <div
          className="rp-marquee-container relative mt-10 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div className="rp-marquee-track flex w-max gap-3 py-2">
            {[...integrations, ...integrations].map((i, idx) => (
              <LogoChip key={i.name + idx} i={i} />
            ))}
          </div>
        </div>

        {/* CTAs + trust strip */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="h-11 px-5">
              Browse all integrations
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-11 px-5">
              Read the API docs
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
            <span>120+ native apps</span>
            <span className="size-1 rounded-full bg-border" />
            <span>REST · GraphQL · Webhooks</span>
            <span className="size-1 rounded-full bg-border" />
            <span>Zapier & Make ready</span>
          </div>
        </div>
      </div>
    </section>
  )
}
