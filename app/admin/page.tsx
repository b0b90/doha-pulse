import type { Metadata } from "next";
import { AdminClient, AdminPreviewNotice } from "@/components/admin/AdminClient";
import { isSupabaseConfigured } from "@/lib/supabase";
import { getAllStations } from "@/lib/stations";

export const metadata: Metadata = {
  title: "Admin — Doha Pulse",
  description: "Doha Pulse admin panel: manage charging stations and blog posts.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  const configured = isSupabaseConfigured;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Admin
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        Manage the stations on the map and the posts on the blog. Every change
        goes through Supabase Auth — there is no public write access.
      </p>

      <div className="mt-8">
        {!configured && (
          <>
            <AdminPreviewNotice />
            <div className="mt-8">
              <h2 className="font-display text-xl font-semibold text-ink">
                Seed data (read-only until Supabase is connected)
              </h2>
              <ul className="mt-4 divide-y divide-sand-deep border-y border-sand-deep">
                {getAllStations().map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-medium text-ink">{s.name.en}</p>
                      <p className="text-xs text-ink-soft">
                        {s.district} · {s.maxKw ?? "—"} kW · {s.status}
                      </p>
                    </div>
                    <span className="text-xs text-ink-soft">{s.slug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
        {configured && <AdminClient />}
      </div>
    </div>
  );
}
