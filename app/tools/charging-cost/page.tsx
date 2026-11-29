import type { Metadata } from "next";
import { ChargingCostTool } from "@/components/tools/ChargingCostTool";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Charging-Cost Estimator — What Does EV Charging Cost in Doha?",
  description:
    "Estimate what a charge costs in Doha. No made-up tariff: Doha has no published per-kWh price, so you enter the price from the Tarsheed app and we do the maths.",
  alternates: {
    canonical: `${SITE_URL}/tools/charging-cost`,
    languages: {
      en: `${SITE_URL}/tools/charging-cost`,
      ar: `${SITE_URL}/tools/charging-cost?lang=ar`,
    },
  },
  openGraph: {
    title: `Charging-Cost Estimator | ${SITE_NAME}`,
    description:
      "What a charge costs in Doha — honestly: no invented tariff, you enter the price.",
    url: `${SITE_URL}/tools/charging-cost`,
    type: "website",
  },
};

export default function ChargingCostPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Tools", url: `${SITE_URL}/tools` },
          { name: "Charging-cost estimator", url: `${SITE_URL}/tools/charging-cost` },
        ])}
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Charging-cost estimator
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        What does a charge actually cost in Doha? The honest answer starts
        with an admission: <strong className="text-ink">there is no single
        published per-kWh tariff</strong> for public charging in Qatar. So
        this tool leaves the price blank for you to fill in from the Tarsheed
        app — it never invents one.
      </p>
      <div className="mt-8">
        <ChargingCostTool />
      </div>
    </div>
  );
}
