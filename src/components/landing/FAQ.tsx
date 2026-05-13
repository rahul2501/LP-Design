import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion"

const faqs = [
  {
    q: "How do I migrate from Recharge to Recurpay?",
    a: "Most Recharge migrations to Recurpay are fully live in under 24 hours. A dedicated migration engineer imports every subscriber, schedule, discount and tokenised payment method into a staging store first, you sign off, then we cut over outside business hours—zero downtime, zero re-auth. Recurpay also pays out the remainder of your Recharge contract.",
  },
  {
    q: "How do I migrate from Loop or Bold to Recurpay?",
    a: "Recurpay has native importers for Loop Subscriptions and Bold Subscriptions—including bundle configurations, prepaid balances, swap windows and discount stacks. The same white-glove migration team handles the entire move in 24–48 hours.",
  },
  {
    q: "Is Recurpay a Shopify subscription app?",
    a: "Yes—Recurpay is a Shopify-native subscription app, built on Shopify Checkout Extensibility with full support for Shop Pay, Apple Pay and Google Pay. It installs from the Shopify App Store in under 5 minutes.",
  },
  {
    q: "How much does Recurpay cost?",
    a: "Recurpay starts at $0/month with a transparent per-order fee. No revenue share, no surprise overages and no fee for upgrading plans. Enterprise pricing is custom and volume-based—talk to us.",
  },
  {
    q: "Does Recurpay integrate with Klaviyo, Gorgias and Razorpay?",
    a: "Yes. Recurpay has native two-way sync with Klaviyo, Gorgias, Postscript, Attentive, Yotpo, Razorpay, Stripe, Triple Whale and 120+ more—plus a full GraphQL/REST API and Zapier connector for everything else.",
  },
  {
    q: "Can subscribers manage their own subscriptions in the portal?",
    a: "Absolutely. Recurpay's customer portal lets subscribers skip, swap, pause, gift and reschedule deliveries on any device—reducing CX ticket volume by an average of 60% in the first month.",
  },
  {
    q: "Does Recurpay work with headless / Hydrogen storefronts?",
    a: "Yes—Hydrogen, Next.js and any custom storefront via our GraphQL and REST APIs, SDKs and webhook events. Engineering documentation is open and public at developers.recurpay.com.",
  },
  {
    q: "How is Recurpay different from Recharge, Bold or Appstle?",
    a: "Recurpay is purpose-built for the modern Shopify era: flat platform pricing, AI churn prevention, a beautifully branded customer portal, headless-ready APIs, and a 24-hour migration squad. Most importantly, our team treats migrations as a free service—not a sales tactic.",
  },
  {
    q: "Is Recurpay PCI-DSS, SOC 2, GDPR and CCPA compliant?",
    a: "Yes. Recurpay is PCI-DSS Level 1, SOC 2 Type II, GDPR and CCPA compliant. We never store raw card data—Shopify handles tokenisation natively, so your compliance lift stays at zero.",
  },
]

export function FAQ() {
  return (
    <section className="border-b border-border/60 bg-background py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-muted-foreground/40" />
            Frequently asked
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Answers, no fluff.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything operators ask before switching to Recurpay—straight from our support inbox.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-background shadow-sm">
          <Accordion type="single" collapsible defaultValue="item-0" className="divide-y divide-border">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-b-0 px-6">
                <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Still curious?{" "}
          <a href="#" className="font-medium text-primary hover:underline">
            Talk to a subscription expert →
          </a>
        </p>
      </div>
    </section>
  )
}
