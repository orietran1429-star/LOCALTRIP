import { useEffect, useRef } from 'react';
const IMG = `${import.meta.env.BASE_URL}images/hero.jpg`;
export default function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf; const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => ref.current?.style.setProperty('--py', `${Math.min(scrollY, 800) * 0.25}px`)); };
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  return (
    <section className="hero" id="top" ref={ref}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 0, backgroundImage: `linear-gradient(180deg,rgba(20,32,22,.1),rgba(20,32,22,.6)),url(${IMG})`, backgroundSize: 'cover', backgroundPosition: 'center calc(50% - var(--py, 0px))' }} />
      <div className="hero-inner" style={{ position: 'relative', zIndex: 1 }}>
        <h1>Đi để khám phá.<br />Đến để hiểu.</h1>
        <p>Tìm những điểm đến thú vị, khám phá câu chuyện địa phương và tạo nên hành trình mang dấu ấn riêng của bạn tại Phú Giáo.</p>
        <div className="row"><a className="btn" href="#ban-do">Khám phá bản đồ</a><a className="btn ghost" href="#hanh-trinh">Tạo hành trình của tôi</a></div>
      </div>
      <span className="scroll" aria-hidden="true" style={{ zIndex: 1 }}>Cuộn xuống</span>
    </section>
  );
}
