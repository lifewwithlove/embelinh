# The Museum of Us

Bảo tàng 3D chúc mừng sinh nhật. [Mở bảo tàng](https://lifewwithlove.github.io/embelinh/)

## Bản website hiện tại

Đối chiếu tới [`69da21b`](https://github.com/lifewwithlove/embelinh/commit/69da21baa54af37d3af4d76a0706e45f45cde905), bản triển khai trên GitHub Pages ngày 11/12/2026 theo giờ Việt Nam.

- **Chapter I · Little You** trưng bày bốn ảnh thời thơ ấu theo thứ tự 1, 2, 4, 3. Mỗi ảnh có lời chú thích riêng và hiển thị đầy khung tranh.
- **Chapter II · The Hearts Around You** và **Chapter III · Two Hearts, One Story** đã có phòng và lời dẫn. Các vị trí trưng bày còn chờ chọn ảnh và chú thích.
- **Private Cinema · Our Moving Memories** chiếu [`vid-chuan.mp4`](./vid-chuan.mp4). Nhạc nền tạm dừng trong phòng chiếu.
- **Grand Hall · The Final Masterpiece** dùng 88 mảnh phối cảnh 3D. Kéo ngang để đổi góc nhìn. Khi đến đúng vị trí, ảnh chân dung hiện trọn và lối vào phòng bí mật mở ra.
- **Secret Chamber · Happy Birthday** có bánh kem, nến và lá thư. Có thể chạm để thổi nến khi micro không dùng được.

## Chỉnh nội dung

Khối `CONFIG` trong [`index.html`](./index.html) quản lý ảnh, chú thích, lời dẫn, video và nhạc. Trường `puzzleImage` chọn ảnh cho Grand Hall. Phần dựng các mảnh phối cảnh nằm trong [`grand-hall-portrait.js`](./grand-hall-portrait.js).

Khi thay đổi website, cập nhật mục **Bản website hiện tại** trong cùng đợt. Dùng commit có thay đổi website gần nhất làm mốc để tiện kiểm tra những cập nhật sau.

## Đóng góp

- [lifewwithlove](https://github.com/lifewwithlove) thực hiện dự án và cung cấp ảnh.
- [Claude](https://github.com/claude) đồng tác giả bản [thiết kế nội thất của bảo tàng](https://github.com/lifewwithlove/embelinh/commit/f0bcc7f8a72360ede8f43a9dfe42eac90bd38eb6).
- [OPEN AI](https://github.com/codex) triển khai [tác phẩm phối cảnh 3D tại Grand Hall](https://github.com/lifewwithlove/embelinh/commit/b0298d6) và [tích hợp ảnh chân dung](https://github.com/lifewwithlove/embelinh/commit/a838b25).
