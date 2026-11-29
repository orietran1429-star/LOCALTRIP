import { catById } from '../data/categories.js';
export default function PlaceCard({ place, added, onToggle }) {
  const c = catById(place.category);
  const img = `${import.meta.env.BASE_URL}images/${place.id}.jpg`;
  return (
    <article className="card">
      <div className="cover" role="img" aria-label={`Ảnh ${place.name}`}
        style={{ backgroundImage: `url(${img}), linear-gradient(135deg,${c.color},#2F4A32)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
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
