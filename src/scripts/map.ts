/**
 * Interactive station map. Loaded only when the visitor asks for it, so the
 * page itself stays fast. Tiles: OpenFreeMap (free, no key), data: OpenStreetMap.
 */
type Pin = { slug: string; name: string; lat: number; lng: number; kw: number | null; fast: boolean; url: string };

export async function mountMap() {
  const box = document.getElementById('mapbox');
  const el = document.getElementById('map');
  if (!box || !el) return;
  const pins: Pin[] = JSON.parse(box.dataset.stations ?? '[]');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = '/vendor/maplibre-gl.css';
  document.head.appendChild(link);
  const mod: any = await import('maplibre-gl');
  const maplibregl = mod.default ?? mod;
  maplibregl.setWorkerUrl('/vendor/maplibre-gl-worker.mjs');
  el.hidden = false;
  const map = new maplibregl.Map({
    container: el,
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [51.5, 25.33],
    zoom: 9.6,
    attributionControl: { compact: true },
    cooperativeGestures: true,
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  map.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: false } }), 'top-right');

  const bounds = new maplibregl.LngLatBounds();
  for (const p of pins) {
    const dot = document.createElement('a');
    dot.href = p.url;
    dot.className = 'dp-pin' + (p.fast ? ' fast' : '');
    dot.setAttribute('aria-label', `${p.name}${p.kw ? `, ${p.kw} kW` : ''}`);
    dot.title = p.name;
    new maplibregl.Marker({ element: dot }).setLngLat([p.lng, p.lat]).addTo(map);
    bounds.extend([p.lng, p.lat]);
  }
  map.fitBounds(bounds, { padding: 48, maxZoom: 12, duration: 0 });

  const css = document.createElement('style');
  css.textContent = `.dp-pin{width:18px;height:18px;border-radius:50%;background:#b07a95;border:3px solid #fff;box-shadow:0 2px 8px rgba(58,6,32,.4);display:block}
  .dp-pin.fast{background:#5c0931;width:22px;height:22px}.dp-pin:focus-visible{outline:3px solid #5c0931;outline-offset:2px}`;
  document.head.appendChild(css);
}
