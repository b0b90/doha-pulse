import type { Metadata } from "next";
import { ChargingTimeTool } from "@/components/tools/ChargingTimeTool";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Charging-Time Estimator — How Long to Charge an EV in Doha",
  description:
    "Estimate how long your EV takes to charge in Doha: battery size, current and target charge, charger power and a realistic efficiency factor.",
  alternates: {
    canonical: `${SITE_URL}/tools/charging-time`,
    languages: {
      en: `${SITE_URL}/tools/charging-time`,
      ar: `${SITE_URL}/tools/charging-time?lang=ar`,
    },
  },
  openGraph: {
    title: `Charging-Time Estimator | ${SITE_NAME}`,
    description:
      "How long to charge your EV in Doha — with realistic speeds, not nameplate promises.",
    url: `${SITE_URL}/tools/charging-time`,
    type: "website",
  },
};

export default function ChargingTimePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Tools", url: `${SITE_URL}/tools` },
          { name: "Charging-time estimator", url: `${SITE_URL}/tools/charging-time` },
        ])}
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Charging-time estimator
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        How long will your car actually take? Enter your battery and the
        charger — the estimate uses a realistic efficiency factor, because
        Doha drivers routinely see less than the nameplate speed.
      </p>
      <div className="mt-8">
        <ChargingTimeTool />
      </div>
    </div>
  );
}
