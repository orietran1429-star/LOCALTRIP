import { EXPERIENCES } from '../data/experiences.js';
export default function Experiences() {
  return (
    <section className="sec" id="trai-nghiem">
      <h2>Chạm vào đời sống địa phương</h2>
      <div className="gallery">
        {EXPERIENCES.map((e, i) => (
          <article key={e.id} className={'xp xp' + (i % 3)} style={{ '--c': e.color }}>
            <h3>{e.name}</h3><small>{e.place}</small><p>{e.text}</p>
            <small>Thời lượng tham khảo: {e.duration}. Điều kiện: {e.condition}.</small>
            <a className="btn sm ghost" href="#hanh-trinh">Xem chi tiết</a>
          </article>))}
      </div>
    </section>
  );
}
