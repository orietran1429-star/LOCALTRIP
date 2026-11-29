import { catById } from '../data/categories.js';
export default function PlaceCard({ place, added, onToggle }) {
  const c = catById(place.category);
  return (
    <article className="card">
      <div className="cover" style={{ '--c': c.color }} role="img" aria-label={`Ảnh minh họa ${place.name} (chưa có ảnh thật)`} />
      <div className="body">
        <span className="cat" style={{ color: c.color }}>{c.label}</span>
        <h3>{place.name}</h3>
        <p>{place.short}</p>
        <small>{place.address}</small>
        <div className="tags">{place.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <button className={'btn sm' + (added ? ' ghost' : '')} onClick={() => onToggle(place.id)}>{added ? 'Bỏ khỏi hành trình' : 'Thêm vào hành trình'}</button>
      </div>
    </article>
  );
}
