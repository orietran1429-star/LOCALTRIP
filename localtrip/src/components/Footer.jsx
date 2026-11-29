export default function Footer() {
  return (
    <footer className="ftr">
      <div><strong>LOCALTRIP</strong><p>Khám phá địa phương. Kết nối những giá trị bản địa.</p></div>
      <div><b>Explore</b><a href="#ban-do">Bản đồ</a><a href="#diem-den">Điểm đến</a><a href="#hanh-trinh">Hành trình</a></div>
      <div><b>Discover</b><a href="#cau-chuyen">Văn hóa</a><a href="#cau-chuyen">Ẩm thực</a><a href="#cau-chuyen">Nông nghiệp</a></div>
      <div><b>Connect</b><a href="#lien-he">Liên hệ</a><a href="#lien-he">Hợp tác</a><a href="/privacy">Quyền riêng tư</a><a href="/terms">Điều khoản</a></div>
      <small>© {new Date().getFullYear()} LOCALTRIP</small>
    </footer>
  );
}
