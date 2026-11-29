import { useState } from 'react';
import { CATEGORIES } from '../data/categories.js';
import { PLACES } from '../data/places.js';
import { buildJourney, travelMin } from '../utils/geo.js';

export default function JourneyBuilder({ selected, setSelected }) {
  const [interests, setInterests] = useState([]);
  const [count, setCount] = useState(4);
  const stops = selected.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean);
  const move = (i, d) => { const s = [...selected]; const j = i + d; if (j < 0 || j >= s.length) return; [s[i], s[j]] = [s[j], s[i]]; setSelected(s); };
  const total = stops.reduce((t, p, i) => t + p.minutes + (i ? travelMin(stops[i - 1], p) : 0), 0);
  const flip = (id) => setInterests((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  return (
    <section className="sec journey" id="hanh-trinh">
      <h2>Hành trình của bạn. Lựa chọn của bạn.</h2>
      <div className="filters">{CATEGORIES.map((c) => <button key={c.id} className={'chip' + (interests.includes(c.id) ? ' on' : '')} style={{ '--c': c.color }} onClick={() => flip(c.id)}>{c.label}</button>)}</div>
      <label className="range">Số điểm dừng: <b>{count}</b> <input type="range" min="2" max={PLACES.length} value={count} onChange={(e) => setCount(+e.target.value)} /></label>
      <button className="btn" onClick={() => setSelected(buildJourney(PLACES, interests, count))}>Tạo hành trình của tôi</button>
      {stops.length === 0 ? <p className="empty">Chưa có điểm dừng. Chọn sở thích rồi tạo hành trình, hoặc thêm điểm từ bản đồ.</p> : (
        <>
          <ol className="stops">{stops.map((p, i) => (
            <li key={p.id}><div><strong>{p.name}</strong><small>{p.minutes} phút tại điểm{i ? `, di chuyển khoảng ${travelMin(stops[i - 1], p)} phút` : ''}</small></div>
              <span><button aria-label="Lên" onClick={() => move(i, -1)}>↑</button><button aria-label="Xuống" onClick={() => move(i, 1)}>↓</button><button aria-label="Xóa" onClick={() => setSelected(selected.filter((x) => x !== p.id))}>✕</button></span></li>))}</ol>
          <p className="total">Tổng thời gian dự kiến: <b>{Math.floor(total / 60)} giờ {total % 60} phút</b> (thời gian di chuyển là ước tính)</p>
        </>)}
    </section>
  );
}
