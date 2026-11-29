"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BatteryCharging } from "lucide-react";

const PRESET_KW = [7, 11, 22, 50, 100, 150, 250];

function formatDuration(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return "—";
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} min`;
  return `${h} h ${m} min`;
}

export function ChargingTimeTool() {
  const [capacity, setCapacity] = useState(60);
  const [current, setCurrent] = useState(20);
  const [target, setTarget] = useState(80);
  const [kw, setKw] = useState(50);
  const [efficiency, setEfficiency] = useState(80);

  const result = useMemo(() => {
    const energy = (capacity * (target - current)) / 100;
    const effectiveKw = (kw * efficiency) / 100;
    const hours = effectiveKw > 0 ? energy / effectiveKw : NaN;
    return { energy, effectiveKw, hours };
  }, [capacity, current, target, kw, efficiency]);

  const valid = target > current && capacity > 0 && kw > 0;

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-sand-deep bg-paper p-5">
          <div>
            <label htmlFor="capacity" className="text-sm font-medium text-ink">
              Usable battery size (kWh)
            </label>
            <input
              id="capacity"
              type="number"
              min={10}
              max={250}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
            />
            <p className="mt-1 text-xs text-ink-soft">
              Common in Doha: BYD Atto 3 ~60 kWh, Tesla Model 3 ~60–75 kWh.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="current" className="text-sm font-medium text-ink">
                Current charge (%)
              </label>
              <input
                id="current"
                type="number"
                min={0}
                max={100}
                value={current}
                onChange={(e) => setCurrent(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="target" className="text-sm font-medium text-ink">
                Target charge (%)
              </label>
              <input
                id="target"
                type="number"
                min={0}
                max={100}
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="text-sm font-medium text-ink">Charger power</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {PRESET_KW.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setKw(preset)}
                  aria-pressed={kw === preset}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                    kw === preset
                      ? "border-maroon bg-maroon text-paper"
                      : "border-sand-deep bg-paper text-ink hover:bg-sand"
                  }`}
                >
                  {preset} kW
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="efficiency" className="text-sm font-medium text-ink">
              Real-world efficiency: {efficiency}%
            </label>
            <input
              id="efficiency"
              type="range"
              min={50}
              max={100}
              value={efficiency}
              onChange={(e) => setEfficiency(Number(e.target.value))}
              className="mt-2 w-full accent-maroon"
            />
            <p className="mt-1 text-xs text-ink-soft">
              Chargers rarely deliver their nameplate speed — Doha drivers
              report 30–60 kW at nominal 150 kW posts. 80% is a realistic
              default.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-sand-deep bg-sand p-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
            <BatteryCharging className="h-5 w-5 text-maroon" strokeWidth={1.75} />
            Your estimate
          </h2>
          {!valid ? (
            <p className="mt-4 text-sm text-ink-soft">
              The target charge must be higher than the current charge.
            </p>
          ) : (
            <>
              <p className="mt-4">
                <span className="font-display text-5xl font-semibold text-maroon">
                  {formatDuration(result.hours)}
                </span>
              </p>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between gap-4 border-b border-sand-deep pb-2">
                  <dt className="text-ink-soft">Energy needed</dt>
                  <dd className="font-medium text-ink">{result.energy.toFixed(1)} kWh</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-sand-deep pb-2">
                  <dt className="text-ink-soft">Effective charging power</dt>
                  <dd className="font-medium text-ink">{result.effectiveKw.toFixed(0)} kW</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Charger nameplate</dt>
                  <dd className="font-medium text-ink">{kw} kW</dd>
                </div>
              </dl>
            </>
          )}
          <p className="mt-6 text-xs leading-relaxed text-ink-soft">
            Charging slows down above 80% as the battery tapers, so the last
            20% takes disproportionately longer. This estimate assumes a
            steady average speed — treat it as a planning figure, not a
            promise.
          </p>
        </div>
      </div>

      <p className="mt-8">
        <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:underline">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          Back to tools
        </Link>
      </p>
    </div>
  );
}
