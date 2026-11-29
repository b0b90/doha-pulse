import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Cable,
  Clock,
  MapPin,
  Navigation,
  PlugZap,
  Zap,
} from "lucide-react";
import { fetchStationBySlug, fetchStations } from "@/lib/supabase";
import { getStationSlugs } from "@/lib/stations";
import { PricingBadge, StatusBadge } from "@/components/site/StatusBadge";
import { StationCard } from "@/components/site/StationCard";
import { ReportBrokenButton } from "@/components/site/ReportBrokenButton";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { googleMapsDirectionsUrl } from "@/types/station";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return getStationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const station = await fetchStationBySlug(slug);
  if (!station) return { title: "Station not found" };
  const title = `${station.name.en} — ${station.maxKw ?? ""} kW EV Charging in ${station.district}, Doha`;
  const description = `${station.name.en} in ${station.district}, Doha: ${station.maxKw ?? "—"} kW ${station.connectors.map((c) => c.type).join(", ")}, operated by ${station.operator}. Verified status, honest pricing, directions.`;
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/stations/${station.slug}`,
      languages: {
        en: `${SITE_URL}/stations/${station.slug}`,
        ar: `${SITE_URL}/stations/${station.slug}?lang=ar`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/stations/${station.slug}`,
      type: "website",
    },
  };
}

export default async function StationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const station = await fetchStationBySlug(slug);
  if (!station) notFound();

  const all = await fetchStations();
  const nearby = all
    .filter((s) => s.slug !== station.slug && s.district === station.district)
    .slice(0, 3);

  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: station.name.en,
    alternateName: station.name.ar,
    description: `${station.maxKw ?? ""} kW EV charging station in ${station.district}, Doha, Qatar. Operated by ${station.operator}.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: station.address,
      addressLocality: "Doha",
      addressCountry: "QA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: station.lat,
      longitude: station.lng,
    },
    ...(station.hours ? { openingHours: station.hours } : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={placeJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Directory", url: `${SITE_URL}/directory` },
          { name: station.name.en, url: `${SITE_URL}/stations/${station.slug}` },
        ])}
      />

      <Link
        href="/directory"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:underline"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        Back to directory
      </Link>

      <header className="mt-6 border-b border-sand-deep pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={station.status} />
          <PricingBadge pricing={station.pricing} />
        </div>
        <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {station.name.en}
        </h1>
        <p className="mt-1 text-lg text-ink-soft" lang="ar" dir="rtl">
          {station.name.ar}
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4" strokeWidth={1.75} />
            {station.address}
          </span>
          <span>{station.operator}</span>
          <span>{station.district}</span>
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-sand-deep bg-sand-deep sm:grid-cols-4">
            <div className="bg-paper px-4 py-4">
              <dt className="text-xs font-medium tracking-wide text-ink-soft">Max power</dt>
              <dd className="font-display mt-1 flex items-baseline gap-1 text-2xl font-semibold text-maroon">
                <Zap className="h-5 w-5 self-center" strokeWidth={2} />
                {station.maxKw ?? "—"}
                <span className="text-sm font-medium text-ink-soft">kW</span>
              </dd>
            </div>
            <div className="bg-paper px-4 py-4">
              <dt className="text-xs font-medium tracking-wide text-ink-soft">Reported power</dt>
              <dd className="mt-1 text-2xl font-semibold text-ink">
                {station.reportedKw ? `${station.reportedKw} kW` : "—"}
              </dd>
              <dd className="text-xs text-ink-soft">
                {station.reportedKw ? "Reported by drivers" : "Not reported yet"}
              </dd>
            </div>
            <div className="bg-paper px-4 py-4">
              <dt className="text-xs font-medium tracking-wide text-ink-soft">Hours</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-lg font-semibold text-ink">
                <Clock className="h-4 w-4 text-ink-soft" strokeWidth={1.75} />
                {station.hours ?? "Not verified"}
              </dd>
            </div>
            <div className="bg-paper px-4 py-4">
              <dt className="text-xs font-medium tracking-wide text-ink-soft">Connectors</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">
                {station.connectors.length} type{station.connectors.length === 1 ? "" : "s"}
              </dd>
            </div>
          </dl>

          <section className="mt-8" aria-labelledby="connectors-heading">
            <h2 id="connectors-heading" className="font-display text-xl font-semibold text-ink">
              Connectors
            </h2>
            <table className="mt-3 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-sand-deep text-start text-xs tracking-wide text-ink-soft">
                  <th className="py-2 pe-4 text-start font-medium">Type</th>
                  <th className="py-2 pe-4 text-start font-medium">Plugs</th>
                  <th className="py-2 text-start font-medium">Power per plug</th>
                </tr>
              </thead>
              <tbody>
                {station.connectors.map((c) => (
                  <tr key={c.type} className="border-b border-sand-deep last:border-b-0">
                    <td className="py-2.5 pe-4 font-medium text-ink">
                      <span className="inline-flex items-center gap-1.5">
                        <Cable className="h-4 w-4 text-maroon" strokeWidth={1.75} />
                        {c.type}
                      </span>
                    </td>
                    <td className="py-2.5 pe-4 text-ink-soft">
                      {c.count ?? "Not verified"}
                    </td>
                    <td className="py-2.5 text-ink">{c.kw} kW</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mt-8" aria-labelledby="notes-heading">
            <h2 id="notes-heading" className="font-display text-xl font-semibold text-ink">
              Notes
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
              {station.notes}
            </p>
            {station.coordsApproximate && (
              <p className="mt-3 max-w-2xl rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-ink">
                The map pin for this station is approximate — it marks the
                area, not the charger itself. Follow the directions link and
                look for the charging bays on arrival.
              </p>
            )}
          </section>

          {station.amenities.length > 0 && (
            <section className="mt-8" aria-labelledby="amenities-heading">
              <h2 id="amenities-heading" className="font-display text-xl font-semibold text-ink">
                Amenities
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {station.amenities.map((a) => (
                  <li key={a} className="rounded-full bg-sand px-3 py-1 text-sm text-ink">
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-sand-deep bg-paper p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Go there</h2>
            <a
              href={googleMapsDirectionsUrl(station)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 text-sm font-semibold text-paper hover:bg-maroon-deep"
            >
              <Navigation className="h-4 w-4" strokeWidth={1.75} />
              Directions in Google Maps
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">
              Live availability and the price for this station are in the
              Tarsheed app (Kahramaa). For the Tesla Supercharger, use the
              Tesla app.
            </p>
          </div>

          <div className="rounded-xl border border-sand-deep bg-paper p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Was it working?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Drivers report what the nameplate doesn&apos;t: real speed and
              broken stalls. If this station let you down, say so — reports
              are reviewed before a station is flagged.
            </p>
            <div className="mt-3">
              <ReportBrokenButton slug={station.slug} />
            </div>
          </div>

          <div className="rounded-xl border border-sand-deep bg-paper p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Pricing, honestly</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Doha has no single published per-kWh tariff for public
              charging. This station&apos;s pricing is listed as{" "}
              <strong className="text-ink">
                {station.pricing === "free-reported"
                  ? "Free (reported)"
                  : station.pricing === "variable"
                    ? "Variable"
                    : "Check the Tarsheed app"}
              </strong>
              . We never invent a price.
            </p>
            <Link href="/tools/charging-cost" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-maroon hover:underline">
              <PlugZap className="h-4 w-4" strokeWidth={1.75} />
              Estimate a charging cost
            </Link>
          </div>
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="mt-12" aria-labelledby="nearby-heading">
          <h2 id="nearby-heading" className="font-display text-2xl font-semibold text-ink">
            More in {station.district}
          </h2>
          <div className="mt-4 divide-y divide-sand-deep border-y border-sand-deep">
            {nearby.map((s) => (
              <StationCard key={s.id} station={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
