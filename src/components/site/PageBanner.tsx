export function PageBanner({ title, image, kicker }: { title: string; image: string; kicker?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b-2 border-border">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-primary/45" />
      <div className="mx-auto max-w-7xl px-4 py-24 text-center text-primary-foreground sm:py-32">
        {kicker && <p className="mb-3 text-sm font-bold tracking-widest uppercase">{kicker}</p>}
        <h1 className="font-display text-5xl font-bold sm:text-7xl">{title}</h1>
      </div>
    </section>
  );
}

export function ComingSoon({ what }: { what: string }) {
  return (
    <div className="mx-auto mt-16 max-w-2xl rounded-3xl border-2 border-dashed border-border bg-card p-10 text-center">
      <p className="font-display text-2xl font-semibold">No {what} posted yet</p>
      <p className="mt-3 text-muted-foreground">
        Check back soon, or get in touch through the form on the home page to hear when they're available.
      </p>
    </div>
  );
}
