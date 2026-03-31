export default function DavanMythWebsite() {
  const products = [
    {
      title: 'Ankh Back Print Tee',
      subtitle: 'Black tee / white back graphic',
      price: '₩59,000',
      badge: 'Core Drop',
      symbol: '☥',
    },
    {
      title: 'Urban Vision Tee',
      subtitle: 'White tee / yellow back graphic',
      price: '₩59,000',
      badge: 'Graphic Drop',
      symbol: '✡',
    },
    {
      title: 'AVAN Logo Tee',
      subtitle: 'Front chest logo / clean silhouette',
      price: '₩49,000',
      badge: 'Essential',
      symbol: 'A',
    },
  ];

  const values = [
    {
      number: '01',
      title: 'Heavy Cotton',
      text: 'Two moods, one base. Clean front balance with strong graphic weight on the back.',
    },
    {
      number: '02',
      title: 'Oversized Fit',
      text: 'Wide shoulder line, thicker neck rib, and a silhouette that feels structured instead of sloppy.',
    },
    {
      number: '03',
      title: 'Myth Language',
      text: 'Symbols, raw marks, and identity-driven graphics built to feel like a world, not just a logo.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.04),transparent_30%)]" />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-black uppercase tracking-[0.28em]">DAVAN MYTH</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.35em] text-white/55">Est. Myth</div>
          </div>
          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.24em] text-white/65 md:flex">
            <a href="#drop" className="transition hover:text-white">Drop</a>
            <a href="#identity" className="transition hover:text-white">Identity</a>
            <a href="#fit" className="transition hover:text-white">Fit</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-28">
          <div>
            <div className="mb-5 inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/65">
              Streetwear / Symbol / Oversized Graphic Wear
            </div>
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.92] tracking-tight md:text-7xl">
              Build The Myth.<br />
              Wear The Mark.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              DAVAN MYTH is built around contrast: a calm front, a hard back graphic, and silhouettes that feel heavy, clean, and deliberate. This is streetwear shaped like identity.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#drop"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.18em] text-black transition hover:scale-[1.02]"
              >
                View First Drop
              </a>
              <a
                href="#identity"
                className="rounded-2xl border border-white/20 px-6 py-3 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Read Identity
              </a>
            </div>
          </div>

          <div className="grid gap-6 md:justify-end">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-950 p-5">
                <div className="mb-3 text-right text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45">Front</div>
                <div className="flex aspect-[4/5] items-center justify-center rounded-[1.2rem] border border-white/10 bg-black">
                  <div className="absolute ml-[-110px] mt-[-110px] text-sm font-black tracking-[0.28em] text-white/95">AVAN</div>
                  <div className="h-[82%] w-[58%] rounded-[1.8rem] border border-white/10 bg-white"></div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl md:-mt-24 md:ml-20">
              <div className="rounded-[1.5rem] border border-white/10 bg-neutral-950 p-5">
                <div className="mb-3 text-right text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45">Back</div>
                <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-[1.2rem] border border-white/10 bg-black text-center">
                  <div className="text-7xl text-white">☥</div>
                  <div className="mt-4 text-xs uppercase tracking-[0.36em] text-white/70">Est. Myth</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="drop" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">First Drop</div>
              <h2 className="mt-2 text-3xl font-black uppercase md:text-5xl">Core Graphics</h2>
            </div>
            <div className="text-sm uppercase tracking-[0.22em] text-white/45">Heavy cotton / thick neck rib / oversized balance</div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {products.map((item) => (
              <article
                key={item.title}
                className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="mb-4 inline-flex rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/55">
                  {item.badge}
                </div>
                <div className="flex aspect-[4/5] items-center justify-center rounded-[1.5rem] border border-white/10 bg-neutral-950 text-7xl font-black text-white/85">
                  {item.symbol}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black uppercase leading-tight">{item.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{item.subtitle}</p>
                  </div>
                  <div className="text-sm font-bold text-white/80">{item.price}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="identity" className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">Identity</div>
              <h2 className="mt-2 text-3xl font-black uppercase leading-tight md:text-5xl">
                Not Just A Logo.<br />
                A World.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {values.map((value) => (
                <div key={value.title} className="rounded-[1.8rem] border border-white/10 bg-black/40 p-6">
                  <div className="text-sm font-black tracking-[0.28em] text-white/35">{value.number}</div>
                  <h3 className="mt-4 text-xl font-black uppercase">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{value.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="fit" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10">
            <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">Fit Direction</div>
            <h2 className="mt-2 text-3xl font-black uppercase md:text-5xl">Shape Before Hype</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Wide Shoulder',
                text: 'The shoulder line should fall with weight, not collapse. Boxy, but still controlled.',
              },
              {
                title: 'Balanced Length',
                text: 'Slightly cropped from the old longline look. Cleaner silhouette, stronger graphic presence.',
              },
              {
                title: 'Strong Neck Rib',
                text: 'A thicker rib collar keeps the shirt from feeling cheap and holds the front logo better.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
                <h3 className="text-2xl font-black uppercase">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-2xl font-black uppercase tracking-[0.24em]">DAVAN MYTH</div>
            <div className="mt-1 text-xs uppercase tracking-[0.3em] text-white/50">Est. Myth</div>
          </div>
          <div className="text-sm text-white/60">Instagram / Contact / Drop Updates</div>
        </div>
      </footer>
    </div>
  );
}
