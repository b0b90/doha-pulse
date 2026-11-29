import { CircleHelp, ShieldCheck, TriangleAlert } from "lucide-react";
import type { PricingState, StationStatus } from "@/types/station";
import { PRICING_LABELS, STATUS_LABELS } from "@/types/station";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<StationStatus, string> = {
  verified: "bg-pine/10 text-pine ring-pine/30",
  unverified: "bg-slate-blue/10 text-slate-blue ring-slate-blue/30",
  "reported-broken": "bg-ember/10 text-ember ring-ember/30",
};

const STATUS_ICON = {
  verified: ShieldCheck,
  unverified: CircleHelp,
  "reported-broken": TriangleAlert,
} as const;

export function StatusBadge({ status }: { status: StationStatus }) {
  const Icon = STATUS_ICON[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset",
        STATUS_STYLE[status],
      )}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2} />
      {STATUS_LABELS[status].en}
    </span>
  );
}

const PRICING_STYLE: Record<PricingState, string> = {
  "free-reported": "bg-pine/10 text-pine ring-pine/30",
  "check-tarsheed-app": "bg-sand text-ink-soft ring-sand-deep",
  variable: "bg-ember/10 text-ember ring-ember/30",
};

export function PricingBadge({ pricing }: { pricing: PricingState }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        PRICING_STYLE[pricing],
      )}
    >
      {PRICING_LABELS[pricing].en}
    </span>
  );
}
