"use client";

import { useEffect, useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

/**
 * Driver report button. For now the report is stored on the device
 * (localStorage) and shown as received; once Supabase is connected, reports
 * are sent to the `station_reports` table for review before a station is
 * flagged. Nothing here writes to the public site without review.
 */
export function ReportBrokenButton({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const [reported, setReported] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(`dp-report-${slug}`)) setReported(true);
    } catch {
      // localStorage unavailable — button still works in-memory
    }
  }, [slug]);

  const report = () => {
    try {
      window.localStorage.setItem(
        `dp-report-${slug}`,
        JSON.stringify({ at: new Date().toISOString(), issue: "reported-broken" }),
      );
    } catch {
      // ignore storage failures
    }
    setReported(true);
  };

  if (reported) {
    return (
      <p className="flex items-start gap-2 rounded-lg border border-pine/30 bg-pine/10 px-4 py-3 text-sm text-pine" role="status">
        <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
        {t("reportThanks")}
      </p>
    );
  }

  return (
    <button
      type="button"
      onClick={report}
      className="inline-flex items-center gap-2 rounded-lg border border-ember/40 bg-ember/10 px-4 py-2.5 text-sm font-medium text-ember hover:bg-ember/20"
    >
      <TriangleAlert className="h-4 w-4" strokeWidth={1.75} />
      {t("reportBroken")}
    </button>
  );
}
