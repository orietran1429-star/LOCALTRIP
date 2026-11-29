import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { CATEGORIES, catById } from '../data/categories.js';
import { PLACES } from '../data/places.js';

export default function MapExplorer({ selected, onToggle }) {
  const el = useRef(null), map = useRef(null), layer = useRef(null), route = useRef(null);
  const [active, setActive] = useState([]);
  const [q, setQ] = useState('');
  const toggleRef = useRef(onToggle); toggleRef.current = onToggle;

  useEffect(() => {
    map.current = L.map(el.current, { scrollWheelZoom: false }).setView([11.3, 106.79], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map.current);
    layer.current = L.layerGroup().addTo(map.current);
    map.current.on('popupopen', (e) => e.popup.getElement().querySelector('[data-add]')?.addEventListener('click', (ev) => toggleRef.current(ev.target.dataset.add)));
    return () => map.current.remove();
  }, []);

  useEffect(() => {
    layer.current.clearLayers();
    PLACES.filter((p) => (!active.length || active.includes(p.category)) && p.name.toLowerCase().includes(q.toLowerCase())).forEach((p) => {
      const icon = L.divIcon({ className: '', html: `<span class="pin" style="background:${catById(p.category).color}"></span>`, iconSize: [18, 18] });
      L.marker([p.lat, p.lng], { icon }).addTo(layer.current).bindPopup(
        `<strong>${p.name}</strong><p>${p.short}</p><button class="btn sm" data-add="${p.id}">Thêm vào hành trình</button>`);
    });
  }, [active, q]);

  useEffect(() => {
    route.current?.remove();
    const pts = selected.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean).map((p) => [p.lat, p.lng]);
    if (pts.length > 1) route.current = L.polyline(pts, { color: '#B5573A', weight: 4, dashArray: '8 8', className: 'route' }).addTo(map.current);
  }, [selected]);

  const flip = (id) => setActive((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  return (
    <section className="sec" id="ban-do">
      <h2>Bản đồ khám phá Phú Giáo</h2>
      <div className="filters" role="group" aria-label="Lọc theo loại">
        {CATEGORIES.map((c) => <button key={c.id} className={'chip' + (active.includes(c.id) ? ' on' : '')} style={{ '--c': c.color }} onClick={() => flip(c.id)}>{c.label}</button>)}
        <input type="search" placeholder="Tìm địa điểm" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm địa điểm" />
      </div>
      <div ref={el} className="map" role="region" aria-label="Bản đồ tương tác" />
    </section>
  );
}
