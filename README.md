# The Museum of Us

Bảo tàng 3D chúc mừng sinh nhật. [Mở bảo tàng](https://lifewwithlove.github.io/embelinh/)

## Bản website hiện tại

Mã website trên `main` được đối chiếu tới [`3b521a5`](https://github.com/lifewwithlove/embelinh/commit/3b521a515c1f9eb1d85246db6d5d48b99b3d19b5). Đã xác nhận bản này lên GitHub Pages ngày 13/12/2026 theo giờ Việt Nam.

- **Chapter I · Little You** trưng bày bốn ảnh thời thơ ấu theo thứ tự 1, 2, 4, 3. Mỗi ảnh có lời chú thích riêng. Phòng dùng ảnh nhẹ trong [`photos/`](./photos/) để tải nhanh hơn và tự chỉnh khung theo tỉ lệ ảnh.
- **Chapter II · The Hearts Around You** trưng bày ảnh kèm chú thích. **Chapter III · Two Hearts, One Story** cũng có ảnh kèm chú thích, với ảnh cuối đặt ở vị trí trung tâm. Chú thích dài có thể cuộn ngay trong bảng đọc. Ở cả ba chương, mỗi khung hiện dấu hỏi cho đến khi người xem tới trước ảnh. Khi xoay ngang iPhone, ảnh nằm bên trái và bảng chú thích có thể cuộn ở bên phải.
- **Memory Corridor** và bản đồ không hiển thị tổng số phòng. Bản đồ chỉ hiện các phòng đã đi qua và phòng kế tiếp.
- **Private Cinema · Our Moving Memories** chiếu [`vid-chuan.mp4`](./vid-chuan.mp4). Nhạc nền giảm dần khi người xem bước vào phòng chiếu và tắt trước khi video phát. Trên iPhone, trang dùng Web Audio để giảm âm lượng nhạc nền. Video bắt đầu tải sau khi rời khu vực mở đầu. Trên màn hình ngang, bố cục chừa chỗ cho các nút và dòng hướng dẫn. Khi cầm iPhone dọc, màn chiếu chiếm nhiều chiều ngang hơn. Có nút tua tới hoặc lùi 5 giây. Khi trình duyệt hỗ trợ thanh điều khiển của bảo tàng ở chế độ toàn màn hình, có thể phát hoặc tạm dừng, kéo thanh tua, bật hoặc tắt tiếng và thoát toàn màn hình. Trên máy có bàn phím, có thể dùng phím mũi tên để tua và phím cách để phát hoặc tạm dừng khi xem toàn màn hình.
- **Grand Hall · The Final Masterpiece** dùng 88 mảnh phối cảnh 3D. Kéo ngang để đổi góc nhìn. Người xem cần căn sát góc đúng hơn để các mảnh khớp, ảnh chân dung hiện trọn và lối vào phòng bí mật mở ra.
- **Secret Chamber · Happy Birthday** có bánh kem, nến và lá thư. Góc nhìn tự điều chỉnh để bánh nằm trong khoảng trống giữa lời chúc và hướng dẫn. Khi thổi nến, bảng hướng dẫn nằm phía dưới. Nhạc nền hạ xuống rất nhẹ lúc ước và tắt khi chuyển sang thổi nến. Micro đo tiếng ồn nền trong khoảng 1,2 giây trước khi bắt đầu nhận hơi thổi. Cần thổi liên tục khoảng nửa giây để tắt nến. Có thể chạm màn hình hoặc nhấp chuột để thổi nến khi micro không dùng được.

## Chỉnh nội dung

Khối `CONFIG` trong [`index.html`](./index.html) quản lý ảnh, chú thích, lời dẫn, video và nhạc. Trường `puzzleImage` chọn ảnh cho Grand Hall. Phần dựng các mảnh phối cảnh nằm trong [`grand-hall-portrait.js`](./grand-hall-portrait.js).

Khi thay đổi website, cập nhật mục **Bản website hiện tại** trong cùng đợt. Dùng commit có thay đổi website gần nhất làm mốc để tiện kiểm tra những cập nhật sau.

## Đóng góp

- [lifewwithlove](https://github.com/lifewwithlove) thực hiện dự án và cung cấp ảnh.
- [Claude](https://github.com/claude) đồng tác giả bản [thiết kế nội thất của bảo tàng](https://github.com/lifewwithlove/embelinh/commit/f0bcc7f8a72360ede8f43a9dfe42eac90bd38eb6).
- [OPEN AI](https://github.com/codex) triển khai [tác phẩm phối cảnh 3D tại Grand Hall](https://github.com/lifewwithlove/embelinh/commit/b0298d6) và [tích hợp ảnh chân dung](https://github.com/lifewwithlove/embelinh/commit/a838b25).
