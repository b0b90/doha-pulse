/** Client-side filtering, search and "nearest to me" for the stations list. */
const km = (aLat: number, aLng: number, bLat: number, bLng: number) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(bLat - aLat) / 2) ** 2 + Math.cos(r(aLat)) * Math.cos(r(bLat)) * Math.sin(r(bLng - aLng) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};

export function initList() {
  const list = document.getElementById('list');
  if (!list) return;
  const cards = [...list.querySelectorAll<HTMLElement>('[data-station]')];
  const input = document.getElementById('sq') as HTMLInputElement | null;
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('.fbtn')];
  const ar = document.documentElement.lang === 'ar';
  const params = new URLSearchParams(location.search);
  let filter = params.get('f') ?? 'all';
  if (input && params.get('q')) input.value = params.get('q')!;

  const match = (c: HTMLElement) => {
    const d = c.dataset;
    const q = (input?.value ?? '').trim().toLowerCase();
    if (q && !d.search!.includes(q)) return false;
    switch (filter) {
      case 'fast': return d.fast === '1';
      case 'ac': return d.fast === '0';
      case 'mall': return d.area === 'mall';
      case 'metro': return d.area === 'metro';
      case 'h24': return d.h24 === '1';
      default: return true;
    }
  };

  const render = () => {
    let n = 0;
    for (const c of cards) {
      const ok = match(c);
      c.hidden = !ok;
      if (ok) n++;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.f === filter));
    if (count) count.textContent = ar ? `${n} محطة` : `${n} station${n === 1 ? '' : 's'}`;
    if (empty) empty.hidden = n > 0;
  };

  buttons.forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f!; render(); }));
  input?.addEventListener('input', render);

  const near = document.getElementById('near') as HTMLButtonElement | null;
  const locate = () => {
    if (!navigator.geolocation || !near) return;
    near.disabled = true;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        cards
          .map((c) => ({ c, d: km(coords.latitude, coords.longitude, +c.dataset.lat!, +c.dataset.lng!) }))
          .sort((a, b) => a.d - b.d)
          .forEach(({ c, d }) => {
            const slot = c.querySelector('[data-dist-live]');
            if (slot) slot.textContent = ` · ${d.toFixed(1)} km`;
            list.appendChild(c);
          });
        near.disabled = false;
        near.setAttribute('aria-pressed', 'true');
      },
      () => {
        near.disabled = false;
        if (count) count.textContent = ar ? 'تعذّر تحديد موقعك. اسمح بالوصول إلى الموقع وحاول مرة أخرى.' : 'Could not get your location. Allow location access and try again.';
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  };
  near?.addEventListener('click', locate);
  if (params.get('near') === '1') locate();
  render();
}
