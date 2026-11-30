# 荒木工務店 — Redesign Concept

![Araki Koumuten website redesign](docs/cover.jpg)

**Xem trang:** https://rk-hoangnh196.github.io/araki-koumuten-redesign/

Bản làm lại (không chính thức) website của **株式会社荒木工務店** — công ty xây dựng địa phương ở Kashiwa (Chiba), thành lập năm 1968. Công ty nhận xây nhà theo yêu cầu, cải tạo nhà, sửa nhà cho người cao tuổi và gia cố chống động đất. Phong cách lấy cảm hứng từ theme nội thất "Pembe": nền kem vân đá, tiêu đề chữ in hoa có chân (Bona Nova), chữ viết tay màu xanh xô thơm và cam đất, nút bo tròn màu cam đất, và các khối xanh rêu đậm.

Trang gốc: https://k-araki.co.jp/

## Điểm nổi bật

- **Header và menu theo Pembe:** logo là bản vẽ nét một ngôi nhà hai tầng (nét mảnh, thẳng, góc vuông, cùng tinh thần với hình vẽ ở phần GET IN TOUCH) kèm chữ ARAKI / KOUMUTEN. Menu chữ in hoa: khi hover, một vạch dọc chạy từ mép trên xuống, mũi tên ▸ xoay 90°, submenu nền xanh rêu trượt lên; mục con khi hover thì đổi màu cam đất và có vạch ngang. Nút "···" mở panel bên phải.
- **Nút và mũi tên:** nút bo tròn có đốm cam nhạt nảy từ góc vào giữa khi hover; mũi tên tròn nở thành viên thuốc "READ MORE →".
- **Hero:** ảnh xếp kiểu collage quanh tiêu đề tiếng Anh kiểu Bona Nova (WE BUILD HOMES THAT BUILD HAPPINESS) và chữ viết tay "Since 1968" tự viết ra.
- **Công trình đã làm (theo khối "Inspired by Modern Living" của theme Luma):** tên công trình chữ lớn xếp so le, mục chưa chọn màu xám nhạt. Khi hover, mục đó chuyển đen và ảnh nghiêng bên phải đổi theo, kèm tên tiếng Nhật. Nút VIEW ALL WORKS mở thêm công trình; bấm vào một công trình để xem chi tiết, có nút chuyển trước/sau.
- **Feedbacks:** nửa trái là ảnh, nửa phải nền vân đá, chữ viết tay "Feedbacks". Lời khách tự chuyển (có chấm chọn, vuốt được trên mobile), và mỗi lời khách đi kèm một ảnh riêng bên trái. Lời khách là văn mẫu và có ghi chú rõ trên trang.
- **Liên hệ (theo khối "Get in touch" của theme Mink):** chữ GET IN TOUCH khổng lồ hiện dần từng chữ cái, phía sau là hình vẽ nét ngôi nhà hiện dần ra và di chuyển nhẹ theo chuột. Rê chuột vào chữ thì con trỏ thành vòng tròn có mũi tên; bấm vào mở form liên hệ trong modal.
- **Các phần còn lại:** dịch vụ, điểm mạnh khi xây nhà, sửa nhà theo 13 khu vực, quy trình 8 bước, hiệp hội/đối tác, lời chào giám đốc, tuyển dụng, thông tin công ty, lịch sử, bản đồ, nút về đầu trang. Form liên hệ có kiểm tra dữ liệu nhưng không gửi thật.
- **Ảnh đồng tông:** mọi ảnh (cả ảnh công trình gốc) được chỉnh cùng một tông ấm và dịu cho hợp màu kem, cam đất, xanh xô thơm.
- **Responsive:** desktop 1440, tablet 1024, mobile 390. Tắt chuyển động khi thiết bị bật chế độ giảm chuyển động.

## Công nghệ

HTML, CSS, JavaScript thuần (không framework, không bước build). Font Google: Bona Nova (tiêu đề tiếng Anh), Jost, Shippori Mincho, Zen Kaku Gothic New, Herr Von Muellerhoff (chữ viết tay).

```
index.html
assets/
  styles.css
  main.js
  img/        ảnh (WebP), favicon, nền vân đá
docs/cover.jpg
```

Chạy thử tại máy:

```bash
python3 -m http.server 8000
```

rồi mở http://localhost:8000

## Ảnh

- Ảnh công trình, nhân viên, chân dung giám đốc và ảnh các khu vực sửa nhà: lấy từ website gốc k-araki.co.jp.
- Ảnh không khí ở hero, giới thiệu, dịch vụ, xây nhà, Feedbacks và liên hệ: lấy từ [Unsplash](https://unsplash.com) (Unsplash License).
- Nền vân đá: tự tạo bằng script.
- Hình vẽ nét ngôi nhà ở phần GET IN TOUCH: lấy từ bản demo theme Mink (WebGeniusLab).

---

*Đây là dự án portfolio thiết kế, không liên kết với 株式会社荒木工務店. Trang đặt `noindex` và form không gửi dữ liệu.*
