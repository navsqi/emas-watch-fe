import { LogoMark } from "@/components/ui/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
            <LogoMark className="size-4" />
          </span>
          <div>
            <p className="text-sm font-bold">
              Emas<span className="text-accent">Watch</span>
            </p>
            <p className="text-xs text-muted">Pantau, bandingkan, dan hitung emas.</p>
          </div>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-muted sm:text-right">
          Data pada halaman ini adalah data mock untuk pengembangan, bukan harga
          transaksi resmi. Sumber: galeri24.co.id · Mata uang: IDR.
        </p>
      </div>
    </footer>
  );
}
