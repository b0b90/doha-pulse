import type { Metadata } from "next";
import { HomeClient } from "@/components/site/HomeClient";
import { getAllPostMeta } from "@/lib/blog";
import { fetchStations } from "@/lib/supabase";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: `${SITE_NAME} — EV Charging Stations in Doha, Qatar`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
    languages: { en: SITE_URL, ar: `${SITE_URL}?lang=ar` },
  },
  openGraph: {
    title: `${SITE_NAME} — EV Charging Stations in Doha, Qatar`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
};

export default async function HomePage() {
  const stations = await fetchStations();
  const posts = getAllPostMeta();
  const verified = stations.filter((s) => s.status === "verified").length;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "EV charging stations in Doha",
    itemListElement: stations.slice(0, 14).map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/stations/${s.slug}`,
      name: s.name.en,
    })),
  };

  return (
    <>
      <JsonLd data={itemListJsonLd} />
      <HomeClient stations={stations} posts={posts} />
      <p className="sr-only">
        Doha Pulse lists {verified} verified EV charging stations in Doha,
        Qatar, operated mainly by Kahramaa through the Tarsheed programme.
      </p>
    </>
  );
}
