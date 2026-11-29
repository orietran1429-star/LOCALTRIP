import { useState } from 'react';
import { SERVICES, SERVICE_TYPES } from '../data/services.js';
export default function Services() {
  const [t, setT] = useState('all');
  const list = SERVICES.filter((s) => t === 'all' || s.type === t);
  return (
    <section className="sec" id="dich-vu">
      <h2>Kết nối với những dịch vụ địa phương</h2>
      <div className="filters">
        {[{ id: 'all', label: 'Tất cả' }, ...SERVICE_TYPES].map((x) => <button key={x.id} className={'chip' + (t === x.id ? ' on' : '')} style={{ '--c': '#2F4A32' }} onClick={() => setT(x.id)}>{x.label}</button>)}
      </div>
      <div className="grid">
        {list.map((s) => (
          <article key={s.id} className="svc"><h3>{s.name}</h3><p>{s.about}</p><small>{s.address}</small>
            <div className="row"><a className="btn sm" href={`tel:${s.phone}`}>Gọi điện</a><a className="btn sm ghost" href={s.map} target="_blank" rel="noopener noreferrer">Chỉ đường</a></div></article>))}
      </div>
    </section>
  );
}
