# The Ultimate Birthday Experience 🎂

Website chúc mừng sinh nhật tương tác, thuần HTML5, CSS3 và JavaScript. Không cần backend hay database. Không có tính năng đếm ngược.

## Cách chạy
Mở file `index.html` bằng trình duyệt là dùng được. Muốn đưa lên mạng, tải cả thư mục lên GitHub Pages, Netlify hoặc Vercel.

## Cấu trúc
```
birthday-website/
├── index.html
├── css/        style.css, animation.css, responsive.css
├── js/         main.js, effects.js, music.js, birthday.js, gallery.js, games.js
├── assets/     images/, music/, icons/, stickers/
└── README.md
```
- `main.js`: cấu hình (CONFIG), hàm dùng chung, thanh điều hướng, thành tựu, tiến trình
- `effects.js`: confetti và pháo hoa (Canvas)
- `music.js`: âm thanh mở quà và trình phát nhạc
- `birthday.js`: màn hình mở quà, bánh, timeline, quiz, lời khen, hộp quà, thư, lọ ước, lời nhắn, thẻ, kết thúc
- `gallery.js`: thư viện ảnh
- `games.js`: 3 mini game và Photo Booth

Các file JS phải được nạp theo đúng thứ tự trong `index.html`.

## Cách cá nhân hóa
Mở `js/main.js`, sửa khối `CONFIG` ở đầu file:
- `name`, `wish`: tên người nhận và lời chúc
- `photos`: thêm ảnh thật bằng cách bỏ ảnh vào `assets/images/` rồi điền đường dẫn, ví dụ `img:"assets/images/1.jpg"`
- `musicUrl`: điền `"assets/music/song.mp3"` để thay nhạc tích hợp
- `timeline`, `quiz`, `compliments`, `gifts`, `letter`, `traits`, `finalGift`: nội dung các mục tương ứng

## Thành tựu
Beginner Explorer (3 khu vực), Memory Hunter (xem hết ảnh), Best Friend (xong Quiz), Treasure Hunter (mở 5 hộp quà), Birthday Master (100%). Mở khóa hết sẽ hiện nút nhận quà đặc biệt.

## Easter egg
- Bấm tiêu đề ở màn hình chính 5 lần
- Gõ chữ `birthday` trên bàn phím

## Lưu ý
- Tiến trình, lọ ước nguyện và lời nhắn lưu bằng LocalStorage nên chỉ nằm trên trình duyệt đang dùng.
- Nhạc được tạo bằng Web Audio, cần một lần bấm trước khi phát (trình duyệt yêu cầu).
