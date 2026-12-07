import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { homes, trips, type Place, type Trip } from '../data/profile';
import { icon } from '../lib/icons';
import { esc, fmtYM, reducedMotion } from '../lib/util';

/**
 * Map tiles. Esri's World Topo works without an API key (attribution required).
 * Other options: Stadia Maps 'alidade_smooth' (free key for your domain),
 * MapTiler, or CARTO (now needs a key).
 */
const TILES = {
  url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
  attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, NGA, EPA, USDA, NPS, &copy; OpenStreetMap contributors',
};

const KIND_LABEL: Record<Trip['kind'], string> = {
  exchange: 'exchange',
  volunteering: 'volunteering',
  training: 'training',
  backpacking: 'backpacking',
};

/** Curved line between two points (quadratic bezier in lat/lng space). */
function arc(a: Place, b: Place, bend = 0.22, steps = 48): L.LatLngExpression[] {
  const mx = (a.lng + b.lng) / 2;
  const my = (a.lat + b.lat) / 2;
  const dx = b.lng - a.lng;
  const dy = b.lat - a.lat;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  const pts: L.LatLngExpression[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lat = (1 - t) ** 2 * a.lat + 2 * (1 - t) * t * cy + t ** 2 * b.lat;
    const lng = (1 - t) ** 2 * a.lng + 2 * (1 - t) * t * cx + t ** 2 * b.lng;
    pts.push([lat, lng]);
  }
  return pts;
}

export function renderTravels(el: HTMLElement) {
  const sorted = [...trips].sort((a, b) => a.start.localeCompare(b.start));
  const years = [...new Set(sorted.map((t) => t.start.slice(0, 4)))];
  const totalStops = sorted.reduce((n, t) => n + t.stops.length, 0);

  el.innerHTML = `
    <div class="wrap">
      <header class="section__head">
        <h2 class="px-title">${icon('pin', { size: 22 })} places</h2>
        <p class="section__lede">Most of these happened through SUTD and the two gap years before Twente. ${sorted.length} trips, ${totalStops} stops — pick one to see it on the map.</p>
      </header>
      <div class="travels">
        <ol class="trips" aria-label="Trips">
          ${years
            .map(
              (y) => `
            <li class="trips__year"><span>${y}</span></li>
            ${sorted
              .filter((t) => t.start.startsWith(y))
              .map(
                (t) => `
              <li>
                <button class="trip trip--${t.kind}" data-trip="${t.id}">
                  <span class="trip__badge">${esc(t.short)}</span>
                  <span class="trip__main">
                    <span class="trip__date">${fmtYM(t.start)} · ${KIND_LABEL[t.kind]}</span>
                    <span class="trip__title">${esc(t.title)}</span>
                    ${t.code ? `<span class="trip__code">${esc(t.code)}</span>` : ''}
                    <span class="trip__more">
                      <span class="trip__desc">${esc(t.description)}</span>
                      ${t.stops.length > 1 ? `<span class="trip__stops">${t.stops.map((s) => esc(s.name)).join(' <i>→</i> ')}</span>` : ''}
                    </span>
                  </span>
                </button>
              </li>`,
              )
              .join('')}`,
            )
            .join('')}
        </ol>
        <div class="map-card">
          <div class="map" id="map" aria-label="Map of trips"></div>
          <div class="map-ctrl">
            <button class="chip is-on" data-act="all">all trips</button>
            <button class="chip" data-act="play">▶ play in order</button>
          </div>
          <p class="map-hint">click the map to enable scroll-zoom</p>
        </div>
      </div>
    </div>`;

  const map = L.map(el.querySelector<HTMLElement>('#map')!, {
    scrollWheelZoom: false,
    worldCopyJump: true,
    zoomSnap: 0.25,
    attributionControl: true,
  });
  map.on('click', () => {
    map.scrollWheelZoom.enable();
    el.querySelector('.map-hint')?.classList.add('is-hidden');
  });

  L.tileLayer(TILES.url, { attribution: TILES.attribution, maxZoom: 18 }).addTo(map);

  const pin = (label: string, cls: string) =>
    L.divIcon({ className: '', html: `<div class="pin ${cls}"><span>${label}</span></div>`, iconSize: [30, 36], iconAnchor: [15, 34], tooltipAnchor: [0, -30] });

  // homes
  const home = homes[0].place;
  homes.forEach((h) => {
    L.marker([h.place.lat, h.place.lng], { icon: pin('⌂', 'pin--home'), zIndexOffset: -100 })
      .addTo(map)
      .bindTooltip(`<b>${esc(h.name)}</b><br>${esc(h.note)} · ${fmtYM(h.from).replace(/^\w+ /, '')}–${h.to === 'now' ? 'now' : fmtYM(h.to).replace(/^\w+ /, '')}`, { direction: 'top' });
  });

  // trips
  type TripLayer = { trip: Trip; lines: L.Polyline[]; markers: L.Marker[]; bounds: L.LatLngBounds };
  const layers: TripLayer[] = sorted.map((t) => {
    const lines: L.Polyline[] = [];
    const first = t.stops[0];
    lines.push(L.polyline(arc(home, first, 0.18), { className: `route route--fly route--${t.kind}`, weight: 2, interactive: false }).addTo(map));
    for (let i = 1; i < t.stops.length; i++) {
      lines.push(L.polyline(arc(t.stops[i - 1], t.stops[i], 0.12, 24), { className: `route route--leg route--${t.kind}`, weight: 3, interactive: false }).addTo(map));
    }
    const markers = t.stops.map((s, i) =>
      L.marker([s.lat, s.lng], { icon: pin(t.stops.length > 1 ? String(i + 1) : t.short, `pin--${t.kind}`), riseOnHover: true })
        .addTo(map)
        .bindTooltip(`<b>${esc(s.name)}</b>${s.approx ? ' <i>(approx.)</i>' : ''}<br>${esc(t.title)} · ${fmtYM(t.start)}`, { direction: 'top' })
        .on('click', () => select(t.id)),
    );
    const bounds = L.latLngBounds(t.stops.map((s) => [s.lat, s.lng] as L.LatLngTuple));
    return { trip: t, lines, markers, bounds };
  });

  const allBounds = L.latLngBounds([
    ...homes.map((h) => [h.place.lat, h.place.lng] as L.LatLngTuple),
    ...sorted.flatMap((t) => t.stops.map((s) => [s.lat, s.lng] as L.LatLngTuple)),
  ]);
  const fitAll = () => map.flyToBounds(allBounds, { padding: [30, 30], duration: reducedMotion() ? 0 : 1.2 });
  map.fitBounds(allBounds, { padding: [30, 30] });

  let active: string | null = null;
  let playTimer = 0;

  const setActiveStyles = () => {
    layers.forEach((ly) => {
      const on = ly.trip.id === active;
      const dim = active !== null && !on;
      ly.lines.forEach((l) => {
        const p = (l as unknown as { _path?: SVGPathElement })._path;
        p?.classList.toggle('is-active', on);
        p?.classList.toggle('is-dim', dim);
        if (on) l.bringToFront();
      });
      ly.markers.forEach((m) => {
        const n = m.getElement()?.querySelector('.pin');
        n?.classList.toggle('is-active', on);
        n?.classList.toggle('is-dim', dim);
        m.setZIndexOffset(on ? 1000 : 0);
      });
    });
    el.querySelectorAll<HTMLElement>('.trip').forEach((b) => b.classList.toggle('is-active', b.dataset.trip === active));
    el.querySelector('[data-act="all"]')!.classList.toggle('is-on', active === null);
  };

  const select = (id: string | null, fly = true) => {
    active = id;
    setActiveStyles();
    if (!fly) return;
    if (id === null) return fitAll();
    const ly = layers.find((l) => l.trip.id === id)!;
    const single = ly.trip.stops.length === 1;
    if (single) map.flyTo(ly.bounds.getCenter(), ly.trip.stops[0].approx ? 5 : 7, { duration: reducedMotion() ? 0 : 1.4 });
    else map.flyToBounds(ly.bounds, { padding: [50, 50], duration: reducedMotion() ? 0 : 1.4 });
  };

  const stopPlay = () => {
    clearTimeout(playTimer);
    playTimer = 0;
    el.querySelector('[data-act="play"]')!.classList.remove('is-on');
    el.querySelector('[data-act="play"]')!.textContent = '▶ play in order';
  };

  const play = (i = 0) => {
    if (i >= sorted.length) {
      stopPlay();
      select(null);
      return;
    }
    select(sorted[i].id);
    playTimer = window.setTimeout(() => play(i + 1), 3200);
  };

  el.querySelector('.trips')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-trip]');
    if (!b) return;
    stopPlay();
    select(active === b.dataset.trip ? null : b.dataset.trip!);
  });
  el.querySelector('.map-ctrl')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'all') {
      stopPlay();
      select(null);
    } else if (playTimer) {
      stopPlay();
    } else {
      b.classList.add('is-on');
      b.textContent = '■ stop';
      play(0);
    }
  });

  window.addEventListener('select-trip', (e) => {
    stopPlay();
    // wait for the scroll to land before flying
    setTimeout(() => select((e as CustomEvent<string>).detail), 450);
  });
  window.addEventListener('show-place', (e) => {
    const { lat, lng, name } = (e as CustomEvent<{ lat: number; lng: number; name: string }>).detail;
    stopPlay();
    select(null, false);
    setTimeout(() => {
      map.flyTo([lat, lng], 11, { duration: reducedMotion() ? 0 : 1.4 });
      L.popup({ closeButton: false }).setLatLng([lat, lng]).setContent(`<b>${esc(name)}</b>`).openOn(map);
    }, 450);
  });

  // Leaflet needs a nudge once the section has its real size
  new ResizeObserver(() => map.invalidateSize()).observe(el.querySelector('#map')!);
  setActiveStyles();
}
