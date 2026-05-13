import { Headphones, Clock, Users, BookOpen, ArrowRight } from "lucide-react"
import { Button } from "../../components/ui/button"

const cards = [
  {
    icon: Headphones,
    title: "24/7 live support",
    body: "Real subscription experts—not bots—via chat, email and phone. Avg. first reply: 47 seconds.",
    meta: "47s reply time",
  },
  {
    icon: Users,
    title: "Dedicated CSM",
    body: "Every brand on Pro+ gets a named Customer Success Manager and a quarterly business review.",
    meta: "Pro & Enterprise",
  },
  {
    icon: BookOpen,
    title: "Recurpay Academy",
    body: "Hundreds of playbooks, on-demand courses and certifications built with leading DTC operators.",
    meta: "500+ resources",
  },
  {
    icon: Clock,
    title: "Free migration crew",
    body: "Our migration squad imports your subscribers, plans and discounts in under 24 hours—zero downtime.",
    meta: "<24h migration",
  },
]

export function Support() {
  return (
    <section className="border-b border-border/60 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              <Headphones className="size-3.5 text-primary" />
              Support that wins awards
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Real humans. <span className="italic text-primary">Real fast.</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              The Shopify ecosystem's highest-rated support team is on your side—from migration to your first
              million in recurring revenue.
            </p>
          </div>
          <Button size="lg" variant="outline" className="h-11 px-5">
            Talk to a human
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, body, meta }) => (
            <div
              key={title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-6 transition hover:shadow-lg hover:shadow-foreground/10"
            >
              <div className="flex items-center justify-between">
                <div className="grid size-10 place-items-center rounded-xl bg-muted text-foreground/70">
                  <Icon className="size-5" />
                </div>
                <span className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {meta}
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
