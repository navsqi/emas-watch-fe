import { LogoMark } from "@/components/ui/icons";

const NAV_ITEMS = [
  { href: "#harga-terkini", label: "Harga Terkini" },
  { href: "#perbandingan", label: "Perbandingan" },
  { href: "#benchmark", label: "Benchmark" },
  { href: "#kalkulator", label: "Kalkulator" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-on-accent">
            <LogoMark className="size-5" />
          </span>
          <span className="text-base font-extrabold tracking-tight">
            Emas<span className="text-accent">Watch</span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-gain" />
          Data Mock
        </span>
      </div>
    </header>
  );
}
