import { Button } from "../../components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../../components/ui/navigation-menu"
import {
  ArrowRight,
  BadgePercent,
  Bot,
  Boxes,
  BookOpen,
  Calendar,
  Coffee,
  Code2,
  Dog,
  FlaskConical,
  Gauge,
  Headphones,
  Leaf,
  LifeBuoy,
  LineChart,
  Newspaper,
  Plug,
  Shirt,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react"
import { cn } from "../../lib/utils"

type MenuLink = {
  title: string
  description: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

const productItems: MenuLink[] = [
  {
    title: "AI churn prevention",
    description: "Predict, intervene, recover—before subscribers leave.",
    href: "#features",
    icon: Bot,
    badge: "Flagship",
  },
  {
    title: "Build-A-Box & bundles",
    description: "Drag-and-drop bundle builder with tiered rules.",
    href: "#features",
    icon: Boxes,
  },
  {
    title: "Dynamic discounts",
    description: "Stackable, LTV-aware pricing on every renewal.",
    href: "#features",
    icon: BadgePercent,
  },
  {
    title: "No-code workflows",
    description: "Visual lifecycle automation, zero engineering.",
    href: "#features",
    icon: Workflow,
  },
  {
    title: "Real-time analytics",
    description: "MRR, LTV, retention cohorts and SKU attribution.",
    href: "#features",
    icon: LineChart,
  },
  {
    title: "Lightning checkout",
    description: "Shopify Checkout Extensibility, Shop Pay, Apple Pay.",
    href: "#features",
    icon: Zap,
  },
]

const solutionsItems: MenuLink[] = [
  {
    title: "Coffee & Beverage",
    description: "Frequency swaps, pre-grind preferences, one-tap pause.",
    href: "#industries",
    icon: Coffee,
  },
  {
    title: "Beauty & Skincare",
    description: "Routine builders, refill detection, gift-with-renewal.",
    href: "#industries",
    icon: Sparkles,
  },
  {
    title: "Health & Supplements",
    description: "Dose-aware schedules and compliant data handling.",
    href: "#industries",
    icon: FlaskConical,
  },
  {
    title: "Pet & Petcare",
    description: "Multi-pet households and breed-specific bundles.",
    href: "#industries",
    icon: Dog,
  },
  {
    title: "Food & Snacks",
    description: "Tasting boxes, surprise drops, seasonal collections.",
    href: "#industries",
    icon: Leaf,
  },
  {
    title: "Apparel & Lifestyle",
    description: "Size profiles, capsule drops, member-only access.",
    href: "#industries",
    icon: Shirt,
  },
]

const resourceItems: MenuLink[] = [
  {
    title: "Blog",
    description: "Subscription strategy, growth playbooks, founder stories.",
    href: "#",
    icon: Newspaper,
  },
  {
    title: "Recurpay Academy",
    description: "Free courses & certifications from top DTC operators.",
    href: "#",
    icon: BookOpen,
  },
  {
    title: "Migration guide",
    description: "Switch from Recharge in 24 hours, zero downtime.",
    href: "#",
    icon: Calendar,
  },
  {
    title: "Case studies",
    description: "How leading brands grew MRR with Recurpay.",
    href: "#customers",
    icon: TrendingUp,
  },
  {
    title: "Help center",
    description: "Hundreds of in-depth, searchable articles.",
    href: "#",
    icon: LifeBuoy,
  },
  {
    title: "Developer docs",
    description: "GraphQL, REST, SDKs and webhooks reference.",
    href: "#",
    icon: Code2,
  },
]

function MegaItem({ item }: { item: MenuLink }) {
  const Icon = item.icon
  return (
    <NavigationMenuLink asChild>
      <a
        href={item.href}
        className="group/mega-item flex items-start gap-3 rounded-xl border border-transparent p-3 transition hover:border-border hover:bg-muted/40 focus:border-border focus:bg-muted/40"
      >
        <div className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-foreground/70 transition group-hover/mega-item:bg-primary group-hover/mega-item:text-primary-foreground">
          <Icon className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{item.title}</span>
            {item.badge && (
              <span className="rounded-full border border-primary/30 bg-primary/5 px-1.5 py-px text-[9px] font-medium uppercase tracking-widest text-primary">
                {item.badge}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
      </a>
    </NavigationMenuLink>
  )
}

function MegaPanel({
  items,
  sidebar,
}: {
  items: MenuLink[]
  sidebar: React.ReactNode
}) {
  return (
    <div className="grid w-[920px] grid-cols-[1fr_280px] gap-0 overflow-hidden">
      <div className="grid grid-cols-2 gap-1 p-4">
        {items.map((it) => (
          <MegaItem key={it.title} item={it} />
        ))}
      </div>
      <div className="relative border-l border-border bg-muted/40 p-5">{sidebar}</div>
    </div>
  )
}

function ProductSidebar() {
  return (
    <div className="flex h-full flex-col">
      <div className="rounded-xl border border-border bg-background p-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-primary">New release</div>
            <div className="text-sm font-semibold text-foreground">Predictive churn 2.0</div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Our new model recovers 32% more at-risk subscribers using behavioural &amp; payment signals combined.
        </p>
        <svg viewBox="0 0 200 60" className="mt-3 h-14 w-full">
          <defs>
            <linearGradient id="hdr-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,40 C30,38 50,35 70,30 C100,22 130,18 160,12 C180,8 195,6 200,5 L200,60 L0,60 Z"
            fill="url(#hdr-grad)"
          />
          <path
            d="M0,40 C30,38 50,35 70,30 C100,22 130,18 160,12 C180,8 195,6 200,5"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <a
          href="#"
          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-1.5"
        >
          Read the release notes
          <ArrowRight className="size-3" />
        </a>
      </div>
      <div className="mt-auto pt-5 text-[11px] text-muted-foreground">
        <div className="mb-2 font-medium uppercase tracking-widest">More</div>
        <ul className="space-y-1.5">
          <li><a href="#" className="hover:text-foreground">Integrations →</a></li>
          <li><a href="#" className="hover:text-foreground">Changelog →</a></li>
          <li><a href="#" className="hover:text-foreground">Roadmap →</a></li>
        </ul>
      </div>
    </div>
  )
}

function SolutionsSidebar() {
  return (
    <div className="flex h-full flex-col">
      <div
        className="relative overflow-hidden rounded-xl border border-border p-4"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklch, var(--primary) 18%, transparent), color-mix(in oklch, var(--primary) 4%, transparent))",
        }}
      >
        <span className="rounded-full border border-primary/30 bg-background/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-primary">
          Case study
        </span>
        <p className="mt-3 text-sm leading-relaxed text-foreground">
          “How Goodrays grew MRR by <span className="font-semibold">42%</span> in 90 days with Recurpay.”
        </p>
        <div className="mt-4 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            MR
          </span>
          <div className="text-[11px]">
            <div className="font-semibold text-foreground">Maya Robles</div>
            <div className="text-muted-foreground">Co-founder, Goodrays</div>
          </div>
        </div>
        <a
          href="#customers"
          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-1.5"
        >
          Read the story
          <ArrowRight className="size-3" />
        </a>
      </div>
      <div className="mt-auto pt-5 text-[11px] text-muted-foreground">
        <div className="mb-2 font-medium uppercase tracking-widest">By role</div>
        <ul className="space-y-1.5">
          <li><a href="#" className="hover:text-foreground">For founders</a></li>
          <li><a href="#" className="hover:text-foreground">For retention leads</a></li>
          <li><a href="#" className="hover:text-foreground">For agencies & partners</a></li>
        </ul>
      </div>
    </div>
  )
}

function ResourcesSidebar() {
  return (
    <div className="flex h-full flex-col">
      <div className="rounded-xl border border-border bg-background p-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-amber-100 text-amber-700">
            <Headphones className="size-4" />
          </span>
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-amber-700">Live · weekly</div>
            <div className="text-sm font-semibold text-foreground">Subscription office hours</div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Drop in every Thursday and get unstuck with our subscription experts—no agenda, no slides.
        </p>
        <a
          href="#"
          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-1.5"
        >
          Reserve your seat
          <ArrowRight className="size-3" />
        </a>
      </div>
      <div className="mt-auto pt-5 text-[11px] text-muted-foreground">
        <div className="mb-2 font-medium uppercase tracking-widest">Quick links</div>
        <ul className="space-y-1.5">
          <li><a href="#" className="hover:text-foreground">System status</a></li>
          <li><a href="#" className="hover:text-foreground">Security & trust</a></li>
          <li><a href="#" className="hover:text-foreground">Contact support</a></li>
        </ul>
      </div>
    </div>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <path d="M3 4v5h5" />
              </svg>
            </div>
            <span className="text-base font-semibold tracking-tight text-foreground">Recurpay</span>
          </a>

          <NavigationMenu className="hidden md:flex" viewport>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground data-open:text-foreground">
                  Product
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MegaPanel items={productItems} sidebar={<ProductSidebar />} />
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground data-open:text-foreground">
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MegaPanel items={solutionsItems} sidebar={<SolutionsSidebar />} />
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "text-muted-foreground hover:text-foreground")}>
                  <a href="#integrations" className="inline-flex items-center gap-1">
                    <Plug className="size-3.5" />
                    Integrations
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "text-muted-foreground hover:text-foreground")}>
                  <a href="#pricing" className="inline-flex items-center gap-1">
                    <Gauge className="size-3.5" />
                    Pricing
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "text-muted-foreground hover:text-foreground")}>
                  <a href="#customers" className="inline-flex items-center gap-1">
                    <Users className="size-3.5" />
                    Customers
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground hover:text-foreground data-open:text-foreground">
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MegaPanel items={resourceItems} sidebar={<ResourcesSidebar />} />
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden text-sm font-medium text-muted-foreground transition hover:text-foreground md:inline-flex"
          >
            Sign in
          </a>
          <Button variant="outline" size="sm" className="hidden md:inline-flex">
            Book a demo
          </Button>
          <Button size="sm" className="gap-1.5">
            <Sparkles className="size-3.5" />
            Install free
          </Button>
        </div>
      </div>
    </header>
  )
}

