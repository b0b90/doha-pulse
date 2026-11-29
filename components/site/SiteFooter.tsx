import Link from "next/link";
import { PlugZap } from "lucide-react";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-sand-deep bg-night text-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-maroon text-paper">
              <PlugZap className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              {SITE_NAME}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand/75">
            The independent directory of every EV charging station in Doha,
            Qatar — verified locations, real specs, honest pricing.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="text-sm font-semibold tracking-wide text-gold">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-sand/80 hover:text-sand" href="/">Map</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/directory">Station directory</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/blog">Blog</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/tools">EV tools</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/map">Full map tools</Link></li>
          </ul>
        </nav>

        <nav aria-label="Tools">
          <h2 className="text-sm font-semibold tracking-wide text-gold">
            Tools
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="text-sand/80 hover:text-sand" href="/tools/charging-time">Charging-time estimator</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/tools/charging-cost">Charging-cost estimator</Link></li>
            <li><Link className="text-sand/80 hover:text-sand" href="/tools/connectors">Connector guide</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-gold">
            Data honesty
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sand/75">
            Station data is verified against the Tarsheed app and driver
            reports. We never invent a price, a power figure, or a
            verification. Live availability lives in the Tarsheed app.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-sand/75">
            Not affiliated with Kahramaa, Tesla, or any operator.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 text-xs text-sand/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© 2026 {SITE_NAME} · Doha, Qatar</span>
          <span>دوحة بلس — دليل شواحن السيارات الكهربائية في الدوحة</span>
        </div>
      </div>
    </footer>
  );
}
