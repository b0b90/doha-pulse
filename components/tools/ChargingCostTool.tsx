"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Wallet } from "lucide-react";

export function ChargingCostTool() {
  const [capacity, setCapacity] = useState(60);
  const [current, setCurrent] = useState(20);
  const [target, setTarget] = useState(80);
  /** Empty by design: Doha has no published per-kWh tariff to pre-fill. */
  const [price, setPrice] = useState("");

  const priceNum = price.trim() === "" ? null : Number(price);
  const priceValid = priceNum !== null && Number.isFinite(priceNum) && priceNum >= 0;

  const result = useMemo(() => {
    const energy = (capacity * (target - current)) / 100;
    const cost = priceValid && priceNum !== null ? energy * priceNum : null;
    return { energy, cost };
  }, [capacity, current, target, priceValid, priceNum]);

  const valid = target > current && capacity > 0;

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-sand-deep bg-paper p-5">
          <div>
            <label htmlFor="cost-capacity" className="text-sm font-medium text-ink">
              Usable battery size (kWh)
            </label>
            <input
              id="cost-capacity"
              type="number"
              min={10}
              max={250}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="cost-current" className="text-sm font-medium text-ink">
                Current charge (%)
              </label>
              <input
                id="cost-current"
                type="number"
                min={0}
                max={100}
                value={current}
                onChange={(e) => setCurrent(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink focus:border-maroon focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cost-target" className="text-sm font-medium text-ink">
                Target charge (%)
              </label>
              <input
                id="cost-target"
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
            <label htmlFor="price" className="text-sm font-medium text-ink">
              Price per kWh (QAR)
            </label>
            <input
              id="price"
              type="number"
              min={0}
              step={0.01}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter the price from the Tarsheed app"
              className="mt-1.5 w-full rounded-lg border border-sand-deep bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-maroon focus:outline-none"
            />
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              Deliberately empty: Doha has no single published per-kWh tariff
              for public charging. Open the Tarsheed app, pick the station,
              and enter the price it shows. Enter 0 if the station is free.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-sand-deep bg-sand p-5">
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
            <Wallet className="h-5 w-5 text-maroon" strokeWidth={1.75} />
            Your estimate
          </h2>
          {!valid ? (
            <p className="mt-4 text-sm text-ink-soft">
              The target charge must be higher than the current charge.
            </p>
          ) : !priceValid ? (
            <>
              <p className="mt-4 text-base leading-relaxed text-ink">
                You need <strong>{result.energy.toFixed(1)} kWh</strong> for
                this charge — but we will not guess the price.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                As of October 2026, no single nationwide per-kWh tariff for
                public EV charging in Qatar could be established. Many
                Tarsheed points were historically free, and pricing is now
                variable per station. Enter the price from the Tarsheed app
                above to see your cost.
              </p>
            </>
          ) : (
            <>
              <p className="mt-4">
                <span className="font-display text-5xl font-semibold text-maroon">
                  QAR {(result.cost ?? 0).toFixed(2)}
                </span>
              </p>
              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between gap-4 border-b border-sand-deep pb-2">
                  <dt className="text-ink-soft">Energy needed</dt>
                  <dd className="font-medium text-ink">{result.energy.toFixed(1)} kWh</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-sand-deep pb-2">
                  <dt className="text-ink-soft">Price you entered</dt>
                  <dd className="font-medium text-ink">
                    QAR {(priceNum ?? 0).toFixed(2)} / kWh
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Cost per 100 km*</dt>
                  <dd className="font-medium text-ink">
                    QAR {priceNum !== null ? ((priceNum * 18) / 100).toFixed(2) : "—"}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                {priceNum === 0
                  ? "At QAR 0.00/kWh this charge is free — many Tarsheed points are reported free, but confirm in the app before you rely on it."
                  : "*Assumes about 18 kWh per 100 km, a typical figure for a mid-size EV. Your car will differ."}
              </p>
            </>
          )}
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
