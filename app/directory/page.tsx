import type { Metadata } from "next";
import { DirectoryClient } from "@/components/site/DirectoryClient";
import { fetchStations } from "@/lib/supabase";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "EV Charging Station Directory — Doha, Qatar",
  description:
    "The full directory of verified EV charging stations in Doha: power, connectors, operator, pricing and verification status for every station.",
  alternates: {
    canonical: `${SITE_URL}/directory`,
    languages: {
      en: `${SITE_URL}/directory`,
      ar: `${SITE_URL}/directory?lang=ar`,
    },
  },
  openGraph: {
    title: `EV Charging Station Directory — Doha, Qatar | ${SITE_NAME}`,
    description:
      "Every verified EV charging station in Doha with real specs and honest pricing.",
    url: `${SITE_URL}/directory`,
    type: "website",
  },
};

export default async function DirectoryPage() {
  const stations = await fetchStations();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Station directory
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        Every charging station we have verified in Doha, with its real power,
        connectors, operator and status. Search, filter and sort — then open a
        station for its full spec sheet and directions.
      </p>
      <div className="mt-8">
        <DirectoryClient stations={stations} />
      </div>
    </div>
  );
}
