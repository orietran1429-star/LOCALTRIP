import { GROUPS, ARTICLES } from '../data/stories.js';
export default function Stories() {
  const [feat, ...rest] = ARTICLES;
  return (
    <section className="sec" id="cau-chuyen">
      <h2>Phú Giáo – không chỉ là một điểm đến</h2>
      <div className="editorial">
        {GROUPS.map((g, i) => <article key={g.id} className={'ed ed' + i}><h3>{g.title}</h3><p>{g.text}</p></article>)}
      </div>
      <h2 className="sub">Những câu chuyện từ vùng đất</h2>
      <div className="articles">
        <article className="feat"><span className="cat">{feat.tag} · {feat.read} phút đọc</span><h3>{feat.title}</h3><a href="#cau-chuyen">Đọc bài</a></article>
        {rest.map((a) => <article key={a.id} className="art"><span className="cat">{a.tag} · {a.read} phút đọc</span><h3>{a.title}</h3><a href="#cau-chuyen">Đọc bài</a></article>)}
      </div>
    </section>
  );
}
