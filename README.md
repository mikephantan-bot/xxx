# Polymer Duel Online v3 — Solo, Đấu Đội, Chat & Khán giả (Hoá 12)

Game trắc nghiệm chương **Polymer (Hoá học 12)** đấu tốc độ thời gian thực trên nhiều máy dùng **Node.js + Express + Socket.IO**.

## Tính năng nổi bật
- **Chế độ Solo (1 vs 1) & Đấu Đội (Team Battle):** Nhiều người vào chung phòng bằng mã 6 ký tự hoặc link mời. Trong Đấu Đội, 2 đội trưởng đặt tên đội, cân bằng quân số rồi cử từng đại diện ra đấu ghi điểm về cho đội.
- **Chat trực tiếp cho cả 2 chế độ:** Hỗ trợ chat theo thời gian thực và nút cổ vũ nhanh cho cả người thi đấu lẫn khán giả.
- **Chế độ Người xem (Khán giả) cho cả 2 chế độ:** Người chơi có thể chọn làm Người xem ngay tại phòng chờ, và ai vào phòng **sau khi trận đấu đã bắt đầu** sẽ tự động vào chế độ Người xem để theo dõi trực tiếp.
- **Tùy chỉnh câu hỏi & chủ đề:** Chủ phòng có thể chọn số lượng câu hỏi mỗi trận (5 / 10 / 15 / 20 / 30 câu) và tích chọn nhiều chủ đề Polymer muốn có (Đại cương, Chất dẻo & Vật liệu, Tơ & Cao su).

## Cập nhật lên GitHub & Render
Chỉ cần thay thế 2 file **`server.js`** và **`public/index.html`** (giữ nguyên `package.json` và `questions.js`), sau đó **Commit changes** trên GitHub — Render sẽ tự deploy lại sau ~1 phút.
(Bản này đã tích hợp sẵn fallback nên dù bạn đặt `index.html` trong `public/index.html` hay ở thư mục gốc đều chạy được!)
