/** "Charge now near me": geolocate, rank fast chargers first by distance. */
type Pin = {
  slug: string; name: string; lat: number; lng: number;
  kw: number | null; fast: boolean; status: string; url: string; restricted?: boolean;
};

const km = (aLat: number, aLng: number, bLat: number, bLng: number) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(bLat - aLat) / 2) ** 2
    + Math.cos(r(aLat)) * Math.cos(r(bLat)) * Math.sin(r(bLng - aLng) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};

export function initChargeNow() {
  document.querySelectorAll<HTMLElement>('[data-charge-now]').forEach((root) => {
    const btn = root.querySelector<HTMLButtonElement>('[data-cn-btn]');
    const out = root.querySelector<HTMLElement>('[data-cn-out]');
    if (!btn || !out) return;
    const ar = document.documentElement.lang === 'ar';
    const pins: Pin[] = JSON.parse(root.dataset.stations ?? '[]');
    const labels = {
      locating: ar ? 'جارٍ تحديد موقعك…' : 'Finding you…',
      nearestFast: ar ? 'أقرب شاحن سريع' : 'Nearest fast charger',
      nearest: ar ? 'الأقرب إليك' : 'Nearest to you',
      navigate: ar ? 'الاتجاهات الآن' : 'Navigate now',
      details: ar ? 'التفاصيل' : 'Details',
      faults: ar ? 'أعطال مبلغ عنها، تحقق قبل الذهاب' : 'Faults reported — check before you go',
      denied: ar
        ? 'تعذّر تحديد الموقع. اسمح بالوصول إلى الموقع، أو اختر من القائمة بالأسفل.'
        : 'Location blocked. Allow location access, or pick from the list below.',
      km: ar ? 'كم' : 'km',
      noPower: ar ? 'القدرة غير مؤكدة' : 'power not confirmed',
      timeout: ar ? 'لم نتمكن من تحديد موقعك في الوقت المناسب. حاول مرة أخرى في مكان مفتوح، أو اختر من القائمة.' : 'Couldn’t get your location in time. Try again, or pick from the list below.',
      again: ar ? 'اشحن الآن بالقرب مني' : 'Charge now near me',
    };
    const idleHTML = btn.innerHTML;
    const power = (kw: number | null) => (kw ? `${kw} kW` : labels.noPower);
    const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
    const show = (msg: string) => { out.hidden = false; out.innerHTML = `<p class="cn-msg">${esc(msg)}</p>`; };
    const reset = () => { btn.disabled = false; btn.innerHTML = idleHTML; btn.removeAttribute('aria-busy'); };

    const run = () => {
      if (!navigator.geolocation) { show(labels.denied); return; }
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = labels.locating;
      const onPos = ({ coords }: GeolocationPosition) => {
          const ranked = pins
            .filter((pin) => !pin.restricted)
            .map((pin) => ({ pin, d: km(coords.latitude, coords.longitude, pin.lat, pin.lng) }))
            .sort((a, b) => a.d - b.d);
          const best = ranked.find((r) => r.pin.fast && r.pin.status !== 'reported-broken')
            ?? ranked.find((r) => r.pin.fast) ?? ranked[0];
          const others = ranked.filter((r) => r !== best).slice(0, 2);
          const nav = `https://www.google.com/maps/dir/?api=1&destination=${best.pin.lat},${best.pin.lng}`;
          out.innerHTML = `
            <p class="cn-kicker">${best.pin.fast ? labels.nearestFast : labels.nearest} · <bdi>${best.d.toFixed(1)} ${labels.km}</bdi></p>
            <p class="cn-name">${esc(best.pin.name)}</p>
            <p class="cn-meta"><bdi>${power(best.pin.kw)}</bdi>${best.pin.status === 'reported-broken' ? ` · ${labels.faults}` : ''}</p>
            <div class="cn-actions">
              <a class="btn btn-light cn-nav" href="${nav}" target="_blank" rel="noopener">${labels.navigate}</a>
              <a class="btn btn-ghost" href="${best.pin.url}">${labels.details}</a>
            </div>
            <div class="cn-alts">${others.map((r) => `<a class="cn-alt" href="${r.pin.url}"><span>${esc(r.pin.name)}</span><span><bdi>${r.d.toFixed(1)} ${labels.km}</bdi> · <bdi>${power(r.pin.kw)}</bdi></span></a>`).join('')}</div>`;
          out.hidden = false;
          reset();
          // Also sort any station list on the page and stamp distances.
          const list = document.getElementById('list');
          if (list) {
            const cards = [...list.querySelectorAll<HTMLElement>('[data-station]')];
            cards
              .map((c) => ({ c, d: km(coords.latitude, coords.longitude, +c.dataset.lat!, +c.dataset.lng!) }))
              .sort((a, b) => a.d - b.d)
              .forEach(({ c, d }) => {
                const slot = c.querySelector('[data-dist-live]');
                if (slot) slot.textContent = `${d.toFixed(1)} ${labels.km}`;
                list.appendChild(c);
              });
          }
          out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      // Fast network/Wi-Fi position first; fall back to GPS only if that fails.
      navigator.geolocation.getCurrentPosition(onPos, (err) => {
        if (err.code === err.PERMISSION_DENIED) { show(labels.denied); reset(); return; }
        navigator.geolocation.getCurrentPosition(onPos, (err2) => {
          show(err2.code === err2.PERMISSION_DENIED ? labels.denied : labels.timeout); reset();
        }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
      }, { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 });
    };
    btn.addEventListener('click', run);
    if (new URLSearchParams(location.search).get('near') === '1'
      && root.dataset.autorun === '1') run();
  });
}
