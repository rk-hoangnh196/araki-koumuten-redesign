# 荒木工務店 — Redesign Concept

![Araki Koumuten website redesign](docs/cover.jpg)

**Xem trang:** https://rk-hoangnh196.github.io/araki-koumuten-redesign/

Bản làm lại (không chính thức) website của **株式会社荒木工務店** — công ty xây dựng địa phương ở Kashiwa (Chiba), thành lập năm 1968. Công ty nhận xây nhà theo yêu cầu, cải tạo nhà, sửa nhà cho người cao tuổi và gia cố chống động đất. Phong cách lấy cảm hứng từ theme nội thất "Pembe": nền kem vân đá, chữ Mincho có chân, chữ viết tay màu xanh xô thơm và cam đất, nút bo tròn màu cam đất, và các khối xanh rêu đậm.

Trang gốc: https://k-araki.co.jp/

## Điểm nổi bật

- **Hero:** ảnh xếp kiểu collage quanh tiêu đề 「いえづくりは、幸せづくり。」. Ảnh hiện dần từ trên xuống, chữ "Since 1968" tự viết ra và ảnh chuyển động nhẹ theo cuộn (parallax).
- **Thông báo quan trọng** (cảnh báo người giả danh công ty đến chào hàng tận nhà): một dòng gọn dưới hero, bấm vào mở hộp thoại đọc toàn văn.
- **Dịch vụ:** ảnh lớn nằm vắt giữa nền sáng và khối xanh rêu, kèm 3 dịch vụ với icon vòng tròn.
- **Công trình đã làm:** danh sách tên công trình chữ lớn; rê chuột thì ảnh chạy theo con trỏ, bấm vào mở hộp thoại chi tiết có nút chuyển trước/sau. Lọc được theo 新築 / リフォーム.
- **Điểm mạnh khi xây nhà:** 3 điểm đánh số trên nền vân đá.
- **Sửa nhà theo khu vực:** 13 khu vực trong nhà (bếp, phòng tắm, nhà vệ sinh…); chọn một khu vực để xem ảnh khung vòm và lời giới thiệu.
- **Quy trình 8 bước** có đường kẻ chạy dần khi cuộn tới; **dải hiệp hội/đối tác**; **lời chào của giám đốc** kèm chữ ký viết tay; **tuyển dụng** với ảnh nhân viên trong khung vòm.
- **Hỏi đáp** (accordion), **thông tin công ty**, **lịch sử** dạng dòng thời gian, **bản đồ**, **form liên hệ** có kiểm tra dữ liệu (không gửi thật).
- **Responsive:** desktop 1440, tablet 1024, mobile 390. Mobile có menu trượt và thanh nút gọi/liên hệ cố định ở đáy màn hình. Tắt chuyển động khi thiết bị bật chế độ giảm chuyển động.

## Công nghệ

HTML, CSS, JavaScript thuần (không framework, không bước build). Font Google: Shippori Mincho, Zen Kaku Gothic New, Bona Nova, Jost, Ms Madi.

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
- Ảnh không khí ở hero, dịch vụ, xây nhà, hỏi đáp và liên hệ: lấy từ [Unsplash](https://unsplash.com) (Unsplash License).
- Nền vân đá: tự tạo bằng script.

---

*Đây là dự án portfolio thiết kế, không liên kết với 株式会社荒木工務店. Trang đặt `noindex` và form không gửi dữ liệu.*
