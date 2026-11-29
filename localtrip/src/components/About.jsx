const ITEMS = [
  ['Sứ mệnh', 'Giúp mọi người khám phá giá trị địa phương qua bản đồ, thông tin trải nghiệm và gợi ý hành trình cá nhân hóa.'],
  ['Tầm nhìn', 'Một cách khám phá địa phương thuận tiện, gần gũi và có chiều sâu.'],
  ['Giá trị cốt lõi', 'Trung thực về thông tin, tôn trọng người địa phương, khám phá có trách nhiệm.'],
  ['Định hướng phát triển', 'Mở rộng sang các vùng khác, thêm đối tác dịch vụ và nội dung câu chuyện.'],
];
export default function About() {
  return (
    <section className="sec" id="gioi-thieu">
      <h2>Khám phá địa phương. Kết nối những giá trị bản địa.</h2>
      <div className="about">{ITEMS.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
  );
}
