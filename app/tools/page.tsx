import type { Metadata } from "next";
import Link from "next/link";
import { BatteryCharging, Cable, Wallet } from "lucide-react";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "EV Tools — Charging Time, Cost & Connectors in Doha",
  description:
    "Free EV tools for Doha drivers: a charging-time estimator, an honest charging-cost estimator (no made-up tariff), and a CCS2 / Type 2 / CHAdeMO connector guide.",
  alternates: {
    canonical: `${SITE_URL}/tools`,
    languages: { en: `${SITE_URL}/tools`, ar: `${SITE_URL}/tools?lang=ar` },
  },
  openGraph: {
    title: `EV Tools — Charging Time, Cost & Connectors in Doha | ${SITE_NAME}`,
    description:
      "Plan your charge: time and cost estimators and a connector guide for Doha.",
    url: `${SITE_URL}/tools`,
    type: "website",
  },
};

const TOOLS = [
  {
    href: "/tools/charging-time",
    icon: BatteryCharging,
    title: "Charging-time estimator",
    body: "Battery size, current charge and charger power — how long to 80% or 100%, with a realistic efficiency factor for the slower speeds Doha drivers actually see.",
  },
  {
    href: "/tools/charging-cost",
    icon: Wallet,
    title: "Charging-cost estimator",
    body: "Honest about Doha pricing: there is no published per-kWh tariff, so you enter the price from the Tarsheed app and we do the maths. Never a made-up number.",
  },
  {
    href: "/tools/connectors",
    icon: Cable,
    title: "Connector guide",
    body: "CCS2 vs Type 2 vs CHAdeMO — which plug your car needs in Doha, which speeds each one carries, and what US-import cars need to know.",
  },
];

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        EV tools
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        Plan your charge before you plug in. Every tool shows its working, and
        the cost tool never invents a price — Doha has no published per-kWh
        tariff, and we say so.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {TOOLS.map(({ href, icon: Icon, title, body }) => (
          <Link
            key={href}
            href={href}
            className="group border-t-2 border-maroon pt-5"
          >
            <Icon className="h-6 w-6 text-maroon" strokeWidth={1.75} />
            <h2 className="font-display mt-3 text-xl font-semibold text-ink group-hover:text-maroon">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
            <span className="mt-3 inline-block text-sm font-medium text-maroon">
              Open the tool
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
