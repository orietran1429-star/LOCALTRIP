const STEPS = [
  ['Explore', 'Khám phá những địa điểm trên bản đồ.'], ['Select', 'Lựa chọn những trải nghiệm bạn yêu thích.'],
  ['Connect', 'Tìm hiểu các dịch vụ liên quan đến hành trình.'], ['Create', 'LOCALTRIP đề xuất hành trình từ lựa chọn của bạn.'],
  ['Discover', 'Khám phá địa phương theo cách của riêng bạn.'],
];
export default function Steps() {
  return (
    <section className="sec" id="quy-trinh">
      <h2>Một hành trình. Nhiều lựa chọn.</h2>
      <ol className="steps">{STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  );
}
