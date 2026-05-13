export function SocialProof() {
  const logos = [
    "BLUME",
    "GOODRAYS",
    "OLIPOP",
    "AGUA",
    "JUICED",
    "FERVOR",
    "MOSSA",
    "HEYDAY",
  ]
  return (
    <section className="border-b border-border/60 bg-background py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Powering subscription revenue for 10,000+ Shopify brands worldwide
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
          {logos.map((name, i) => (
            <div
              key={name}
              className="flex items-center justify-center text-center text-sm font-semibold tracking-[0.18em] text-muted-foreground/70 transition hover:text-foreground"
              style={{ fontFamily: i % 2 === 0 ? "Inter Variable, sans-serif" : "Georgia, serif" }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
