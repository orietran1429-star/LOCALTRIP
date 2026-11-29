import { useState } from 'react';
export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); /* TODO: POST tới API backend */ setSent(true); };
  return (
    <section className="sec" id="lien-he">
      <h2>Cùng kết nối và khám phá</h2>
      {sent ? <p className="empty">Đã gửi. Chúng tôi sẽ phản hồi sớm.</p> : (
        <form onSubmit={submit} className="form">
          <input required name="name" placeholder="Họ tên" autoComplete="name" />
          <input required type="email" name="email" placeholder="Email" autoComplete="email" />
          <input type="tel" name="phone" placeholder="Số điện thoại" autoComplete="tel" />
          <select name="type" aria-label="Loại nhu cầu"><option>Tôi muốn tìm hiểu địa điểm</option><option>Tôi muốn kết nối dịch vụ</option><option>Tôi muốn hợp tác</option><option>Khác</option></select>
          <textarea required name="msg" rows="4" placeholder="Nội dung" />
          <button className="btn">Gửi liên hệ</button>
        </form>)}
    </section>
  );
}
