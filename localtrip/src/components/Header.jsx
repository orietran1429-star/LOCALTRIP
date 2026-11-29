import { useState } from 'react';
const LINKS = [['#ban-do', 'Bản đồ'], ['#cau-chuyen', 'Câu chuyện'], ['#diem-den', 'Điểm đến'], ['#hanh-trinh', 'Hành trình'], ['#dich-vu', 'Dịch vụ'], ['#gioi-thieu', 'Giới thiệu'], ['#lien-he', 'Liên hệ']];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hdr">
      <a href="#top" className="logo">LOCALTRIP</a>
      <button className="burger" aria-expanded={open} aria-label="Mở menu" onClick={() => setOpen(!open)}>☰</button>
      <nav className={open ? 'open' : ''}>{LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}</nav>
    </header>
  );
}
