import { FaXTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa6"

const columns = [
  {
    title: "Product",
    links: ["Features", "Customer portal", "Build-a-box", "Analytics", "Integrations", "API & SDKs", "Changelog"],
  },
  {
    title: "Solutions",
    links: ["Coffee & beverage", "Beauty & skincare", "Health & supplements", "Pet & petcare", "Food & snacks", "Apparel"],
  },
  {
    title: "Resources",
    links: ["Blog", "Recurpay Academy", "Case studies", "Migration guide", "Help center", "Developer docs", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Partners", "Press kit", "Contact", "Security"],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <a href="#" className="flex items-center gap-2">
              <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                </svg>
              </div>
              <span className="text-base font-semibold text-foreground">Recurpay</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The conversion-first subscription platform for modern Shopify brands. Built for scale, designed for retention.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[FaXTwitter, FaLinkedinIn, FaInstagram, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid size-9 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-[11px]">
              {["SOC 2 Type II", "PCI-DSS L1", "GDPR", "CCPA"].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-medium text-muted-foreground"
                >
                  <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-xs font-semibold uppercase tracking-widest text-foreground">{col.title}</div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-muted-foreground transition hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Recurpay, Inc. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
            <a href="#" className="hover:text-foreground">Sitemap</a>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              All systems normal
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
