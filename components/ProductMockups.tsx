import { CheckCircle2 } from "lucide-react";
import type { Lang } from "@/components/i18nPaths";

/** Small illustrated product "screens" built with CSS only (no images, no JS animation). */

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#06124a]/85 shadow-[0_40px_100px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span className="ml-2 truncate text-xs font-semibold text-white/55">{title}</span>
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </div>
  );
}

// Short labels shown inside the mockups. Keep the French compact: space is tight.
const copy = {
  en: {
    payslip: {
      frame: "Primus HRMS · Payroll",
      rows: ["Basic salary", "Allowances", "PAYE", "CSG", "NSF"],
      eyebrow: "Payslip",
      title: "Monthly payroll",
      approved: "Approved",
      net: "Net pay",
    },
    checkout: { frame: "Primus POS · Checkout", current: "Current sale", total: "Total", pay: "Pay" },
    stock: {
      frame: "Primus Stock · Inventory",
      eyebrow: "Stock levels",
      title: "All locations",
      inStock: "In stock",
      low: "Low",
      tiles: ["Movements", "Purchases", "Valuation"],
    },
  },
  fr: {
    payslip: {
      frame: "Primus HRMS · Paie",
      rows: ["Salaire de base", "Indemnités", "PAYE", "CSG", "NSF"],
      eyebrow: "Bulletin de paie",
      title: "Paie mensuelle",
      approved: "Validé",
      net: "Net à payer",
    },
    checkout: { frame: "Primus POS · Caisse", current: "Vente en cours", total: "Total", pay: "Payer" },
    stock: {
      frame: "Primus Stock · Inventaire",
      eyebrow: "Niveaux de stock",
      title: "Tous les sites",
      inStock: "En stock",
      low: "Faible",
      tiles: ["Mouvements", "Achats", "Valorisation"],
    },
  },
};

function Bar({ w, className = "bg-white/20" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />;
}

export function PayslipMock({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang].payslip;
  const rows = [
    { label: t.rows[0], w: "70%" },
    { label: t.rows[1], w: "38%" },
    { label: t.rows[2], w: "26%", minus: true },
    { label: t.rows[3], w: "18%", minus: true },
    { label: t.rows[4], w: "12%", minus: true },
  ];
  return (
    <Frame title={t.frame}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">{t.eyebrow}</p>
          <p className="mt-1 text-lg font-bold">{t.title}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">
          <CheckCircle2 size={14} /> {t.approved}
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[7rem_1fr] items-center gap-3 text-sm">
            <span className="text-white/70">{row.label}</span>
            <Bar w={row.w} className={row.minus ? "bg-rose-300/50" : "bg-cyan-300/60"} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/8 px-4 py-3">
        <span className="text-sm font-semibold text-white/80">{t.net}</span>
        <Bar w="40%" className="bg-gradient-to-r from-cyan-300 to-white" />
      </div>
    </Frame>
  );
}

export function CheckoutMock({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang].checkout;
  const items = ["58%", "44%", "66%", "36%"];
  return (
    <Frame title={t.frame}>
      <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }).map((_, index) => (
            <span
              key={index}
              className={`aspect-square rounded-xl border border-white/10 ${index === 4 ? "bg-violet-400/40" : "bg-white/8"}`}
            />
          ))}
        </div>
        <div className="flex flex-col rounded-xl border border-white/10 bg-white/6 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-200">{t.current}</p>
          <div className="mt-3 space-y-2.5">
            {items.map((w, index) => (
              <div key={index} className="flex items-center justify-between gap-3">
                <Bar w={w} />
                <span className="h-2 w-8 rounded-full bg-white/30" />
              </div>
            ))}
          </div>
          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm font-bold">
              {t.total} <span className="h-2.5 w-14 rounded-full bg-white/70" />
            </div>
            <span className="mt-3 block rounded-lg bg-gradient-to-r from-violet-500 to-[#4d9fff] py-2 text-center text-sm font-bold">{t.pay}</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function StockMock({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang].stock;
  const bars = [72, 48, 88, 30, 64, 92, 56];
  return (
    <Frame title={t.frame}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">{t.eyebrow}</p>
          <p className="mt-1 text-lg font-bold">{t.title}</p>
        </div>
        <div className="flex gap-3 text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-300" />{t.inStock}</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-300" />{t.low}</span>
        </div>
      </div>
      <div className="mt-6 flex h-40 items-end gap-3 border-b border-white/10 pb-1">
        {bars.map((height, index) => (
          <span
            key={index}
            className={`flex-1 origin-bottom rounded-t-lg ${height < 40 ? "bg-gradient-to-t from-amber-500/70 to-amber-300" : "bg-gradient-to-t from-emerald-500/60 to-emerald-300"}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {t.tiles.map((label) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/6 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-white/60">{label}</p>
            <span className="mt-2 block h-2 w-3/4 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ProductMock({ kind, lang = "en" }: { kind: "payslip" | "checkout" | "stock"; lang?: Lang }) {
  if (kind === "payslip") return <PayslipMock lang={lang} />;
  if (kind === "checkout") return <CheckoutMock lang={lang} />;
  return <StockMock lang={lang} />;
}
