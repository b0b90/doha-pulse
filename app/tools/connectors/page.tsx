import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cable } from "lucide-react";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "EV Connector Guide — CCS2 vs Type 2 vs CHAdeMO in Doha",
  description:
    "Which plug does your EV need in Doha? CCS2 is the dominant DC fast-charging connector, Type 2 is the AC standard, CHAdeMO is legacy — plus what US-import cars need to know.",
  alternates: {
    canonical: `${SITE_URL}/tools/connectors`,
    languages: {
      en: `${SITE_URL}/tools/connectors`,
      ar: `${SITE_URL}/tools/connectors?lang=ar`,
    },
  },
  openGraph: {
    title: `EV Connector Guide — CCS2 vs Type 2 vs CHAdeMO | ${SITE_NAME}`,
    description:
      "Which plug your car needs in Doha, and which speeds each connector carries.",
    url: `${SITE_URL}/tools/connectors`,
    type: "website",
  },
};

const FAQS = [
  {
    q: "What connector does my EV need in Doha?",
    a: "For DC fast charging, CCS2 — it is the dominant connector in Qatar, on Kahramaa/Tarsheed chargers and the Tesla Supercharger. For AC charging, Type 2 (11–22 kW).",
  },
  {
    q: "Can I use a CHAdeMO charger in Doha?",
    a: "CHAdeMO is legacy in Qatar. Many older DC posts carry both CCS2 and CHAdeMO, but new installations are CCS2. If your car is CHAdeMO-only (for example, an older Nissan Leaf), check the station's connector list before you go.",
  },
  {
    q: "My car is a US import with NACS or CCS1. Will it charge in Doha?",
    a: "Not directly — you need an adapter. Doha's public network is CCS2 and Type 2. Adapters exist, but check your car's manual and the adapter's rating before relying on one at a 150 kW post.",
  },
  {
    q: "What is the fastest connector in Doha?",
    a: "CCS2 at the Tesla Supercharger in Doha Festival City (up to 250 kW), followed by 180 kW CCS2 at Katara and The Pearl. Kahramaa's standard DC posts are 50–150 kW.",
  },
  {
    q: "What is Type 2 used for?",
    a: "AC charging at 11 kW or 22 kW — malls, hotels, workplaces and residential compounds. A full charge takes roughly 5–7 hours, so Type 2 suits parking, not pit stops.",
  },
];

export default function ConnectorsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Tools", url: `${SITE_URL}/tools` },
          { name: "Connector guide", url: `${SITE_URL}/tools/connectors` },
        ])}
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Connector guide
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-soft">
        Doha&apos;s public network speaks two plugs. Everything else is an
        edge case — here is the whole picture.
      </p>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-sand-deep bg-paper p-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
            <Cable className="h-5 w-5 text-maroon" strokeWidth={1.75} />
            CCS2 — DC fast charging
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            The dominant DC connector in Qatar. Found on every Kahramaa /
            Tarsheed fast charger and on the Tesla Supercharger. Speeds from
            50 kW up to 250 kW at Doha Festival City. If your car has one
            DC port, it is almost certainly CCS2.
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
            <div><dt className="text-ink-soft">Use</dt><dd className="font-medium text-ink">DC fast</dd></div>
            <div><dt className="text-ink-soft">Power</dt><dd className="font-medium text-ink">50–250 kW</dd></div>
            <div><dt className="text-ink-soft">Where</dt><dd className="font-medium text-ink">Everywhere public</dd></div>
          </dl>
        </section>

        <section className="rounded-xl border border-sand-deep bg-paper p-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
            <Cable className="h-5 w-5 text-maroon" strokeWidth={1.75} />
            Type 2 — AC charging
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            The standard AC connector: 11 kW or 22 kW at malls, hotels,
            workplaces and residential compounds. A full charge takes roughly
            5–7 hours — Type 2 is for parking, not pit stops.
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
            <div><dt className="text-ink-soft">Use</dt><dd className="font-medium text-ink">AC slow</dd></div>
            <div><dt className="text-ink-soft">Power</dt><dd className="font-medium text-ink">11–22 kW</dd></div>
            <div><dt className="text-ink-soft">Where</dt><dd className="font-medium text-ink">Malls, hotels, home</dd></div>
          </dl>
        </section>

        <section className="rounded-xl border border-sand-deep bg-paper p-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
            <Cable className="h-5 w-5 text-maroon" strokeWidth={1.75} />
            CHAdeMO — legacy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            The older Japanese DC standard. Many older DC posts carry both
            CCS2 and CHAdeMO, but new installations in Qatar are CCS2.
            CHAdeMO-only cars (older Nissan Leaf, for example) should check a
            station&apos;s connector list on its detail page before driving
            there.
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
            <div><dt className="text-ink-soft">Use</dt><dd className="font-medium text-ink">DC fast</dd></div>
            <div><dt className="text-ink-soft">Power</dt><dd className="font-medium text-ink">Up to 50 kW</dd></div>
            <div><dt className="text-ink-soft">Where</dt><dd className="font-medium text-ink">Older posts only</dd></div>
          </dl>
        </section>

        <section className="rounded-xl border border-maroon/30 bg-maroon-soft p-5">
          <h2 className="font-display text-xl font-semibold text-ink">
            US-import cars (NACS / CCS1)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            A car imported from the US with a NACS or CCS1 port cannot plug
            directly into Doha&apos;s CCS2 / Type 2 network — it needs an
            adapter. Check the adapter&apos;s power rating and your car&apos;s
            manual before using one at a 150 kW post.
          </p>
        </section>
      </div>

      <section className="mt-12 border-t border-sand-deep pt-8" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-display text-2xl font-semibold text-ink">
          Questions, answered
        </h2>
        <dl className="mt-6 space-y-6">
          {FAQS.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1 text-base leading-relaxed text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-10">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:underline">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to tools
        </Link>
      </p>
    </div>
  );
}
