# Toán 7 KNTT — Học Viện Siêu Anh Hùng

Ứng dụng web học **Toán lớp 7 (Bộ sách Kết nối tri thức với cuộc sống — Tập 1 & Tập 2)** chạy trực tiếp trên trình duyệt, không cần cấu hình server, lưu trữ cục bộ bằng `localStorage` và hỗ trợ sao lưu/đồng bộ qua tệp **JSON**.

---

## 1. Tính năng nổi bật

- **Hiển thị Toán học sắc nét (KaTeX):** Mọi phân số, lũy thừa, căn bậc hai, ký hiệu hình học ($\widehat{ABC}$, $\triangle$, $\parallel$, $\perp$), tập hợp số ($\mathbb{Q}, \mathbb{R}$) và trục số SVG trực quan đều hiển thị rõ ràng, không vỡ font.
- **Mục lục chuẩn SGK (10 Chương — 37 Bài học):** Chia theo **Tập 1** (Chương I–V) và **Tập 2** (Chương VI–X), hỗ trợ lọc theo tập và tìm kiếm nhanh bài học.
- **Lộ trình học 4 Chặng tuần tự (chống mất gốc):** Phải hoàn thành chặng trước mới mở khóa chặng sau.
- **Gamification — Phòng Truyền Thống Siêu Anh Hùng:** Bộ sưu tập **24 Sticker Siêu Anh Hùng** vẽ bằng vector SVG độc đáo, mở khóa kèm hiệu ứng pháo hoa khi hoàn thành xuất sắc bài học.
- **Góc Phụ Huynh / Admin (PIN mặc định: `1234`):** Quản lý bài giảng, thêm câu hỏi có thanh công cụ chèn nhanh công thức Toán + xem trước KaTeX trực tiếp, tạo Sticker mới, tùy chỉnh điều kiện thưởng và nhập/xuất JSON.

---

## 2. Cấu trúc thư mục

```text
Lesson02/
├── index.html            # Giao diện chính, header, sidebar mục lục & các modal
├── styles.css            # Hiệu ứng Glassmorphism, animation & trạng thái Sticker
├── README.md             # Tài liệu hướng dẫn sử dụng
└── js/
    ├── curriculum.js     # Mục lục 10 Chương, 37 Bài học (Tập 1 & Tập 2)
    ├── lesson_stages.js  # Nội dung 4 Chặng (Lý thuyết Bình dân học vụ, Ví dụ, Khởi động, SGK)
    ├── heroes.js         # Bộ 24 Sticker Siêu Anh Hùng SVG & hàm tạo Sticker tùy chỉnh
    ├── confetti.js       # Hiệu ứng pháo hoa chúc mừng trên HTML5 Canvas
    ├── storage.js        # Lưu trữ localStorage & Xuất/Nhập JSON (Full Backup & Content Pack)
    ├── admin.js          # Giao diện Góc Phụ Huynh / Admin
    └── app.js            # Bộ điều khiển luồng học 4 Chặng & Bác Sĩ Bắt Bệnh
```

---

## 3. Cách chạy chương trình

1. Mở thư mục dự án và **nhấp đúp chuột** vào tệp `index.html` để mở bằng trình duyệt (Chrome, Edge, Firefox...).
2. Ứng dụng hoạt động ngay ở cả chế độ `file://` lẫn khi chạy qua HTTP server cục bộ.
3. Dữ liệu học tập được tự động lưu trên trình duyệt (`localStorage` với khóa `toan7_kntt_state_v1`).

> **Lưu ý:** Cần có kết nối Internet lần đầu để trình duyệt tải Tailwind CSS, Google Fonts và KaTeX từ CDN.

---

## 4. Hướng dẫn học tập theo 4 Chặng

Khi chọn một bài học ở thanh **Mục lục SGK** bên trái (hoặc bấm nút **Bắt đầu / Tiếp tục** ở trang chủ), học sinh sẽ đi qua 4 chặng tuần tự:

1. **Chặng 1 — Lý thuyết "Bình dân học vụ" & Ví dụ mẫu:**
   - Đọc các ý trọng tâm ngắn gọn, mẹo nhớ nhanh và hình minh họa trực quan (như trục số SVG).
   - Xem ít nhất 3 ví dụ mẫu (từ *Siêu dễ* đến *Trung bình*) có **Gợi ý tư duy** và **Lời giải từng bước** giải thích lý do ở từng dòng.
   - Bấm **"Tôi đã hiểu bài! Mở khóa Chặng 2"** để chuyển chặng.
2. **Chặng 2 — Luyện tập Khởi động:**
   - Làm các câu hỏi cơ bản (trắc nghiệm hoặc điền số).
   - Nếu chọn sai, hệ thống báo ngay và hiện **Gợi ý nhỏ** để học sinh sửa lại ngay câu đó.
   - Hoàn thành đúng toàn bộ câu khởi động để mở khóa Chặng 3.
3. **Chặng 3 — Chinh phục Bài tập Sách Giáo Khoa:**
   - Làm các bài tập tiêu biểu trích từ SGK/SBT (có đồng hồ đếm thời gian).
   - Nếu bị bí, bấm **"Xem gợi ý từng bước"** để tự gỡ rối thay vì xem ngay đáp án.
   - Bấm **"Nộp bài & Gặp Bác Sĩ Bắt Bệnh"** để chấm điểm.
4. **Chặng 4 — Bảng Tổng Kết & Bác Sĩ Bắt Bệnh:**
   - Xem **Điểm số (%)** và **Thời gian làm bài**.
   - Với mỗi câu làm sai, **Bác Sĩ Bắt Bệnh** hiển thị: *Đáp án của con* vs *Đáp án đúng*, *Con đang hổng ở đâu*, *Cách khắc phục & Mẹo nhớ*, kèm *Lời giải chi tiết*.
   - Nếu đạt từ **80% trở lên** (có thể chỉnh trong Admin): Nhận điểm XP, hiệu ứng pháo hoa và mở khóa **1 Sticker Siêu Anh Hùng** mới.

---

## 5. Hướng dẫn Góc Phụ Huynh / Admin

1. Nhấn nút **🔐 Góc Phụ Huynh** ở góc trên bên phải màn hình.
2. Nhập mã PIN mặc định **`1234`** để mở khóa.
3. Trong trang Quản trị, bạn có thể:
   - **Ngân hàng Câu hỏi:** Chọn Chương & Bài học, thêm câu hỏi cho Chặng 2 hoặc Chặng 3. Sử dụng **thanh chèn nhanh Toán học** (`Phân số`, `Số mũ`, `Căn √`, `Nhân ×`, `Góc ∠`, `Tam giác △`, `∥`, `⊥`) và kiểm tra hiển thị ở khung **Xem trước công thức trực tiếp**.
   - **Lý thuyết & Ví dụ:** Bổ sung thêm mục lý thuyết dễ hiểu hoặc ví dụ mẫu từng bước.
   - **Kho Sticker & Thưởng:** Tạo thêm Sticker Siêu Anh Hùng mới, thay đổi ngưỡng điểm mở khóa Sticker (`60%–100%`), chọn kiểu mở khóa (*Ngẫu nhiên* hoặc *Theo thứ tự*) và đổi mã PIN.
   - **Sao lưu & Nhập JSON:**
     - **Xuất dữ liệu (Full JSON):** Sao lưu toàn bộ tiến độ của bé + nội dung tùy chỉnh.
     - **Xuất gói Nội dung JSON:** Chỉ xuất câu hỏi, bài giảng & Sticker tùy chỉnh.
     - **Nhập dữ liệu (Import JSON):** Nạp bản sao lưu hoặc nạp hàng loạt **Content Pack JSON** (có sẵn mẫu JSON trong trang Admin để nhờ AI sinh thêm câu hỏi cho các chương tiếp theo).


---

## 6. Hướng dẫn đưa lên mạng & Nhúng vào Google Sites (Cách 1)

Ứng dụng là web tĩnh hoàn toàn (HTML/CSS/JS), bạn có thể đưa lên mạng miễn phí theo một trong hai cách dưới đây rồi nhúng vào Google Sites:

### Bước 1: Đưa thư mục dự án lên host tĩnh miễn phí (chọn 1 trong 2)

#### Lựa chọn A — Netlify Drop (Nhanh nhất, không cần gõ lệnh)
1. Truy cập https://app.netlify.com/drop (đăng nhập miễn phí bằng Google hoặc GitHub).
2. Kéo và thả toàn bộ thư mục **`Lesson02`** (chứa `index.html`, `styles.css`, thư mục `js/`) vào ô tải lên.
3. Sau vài giây, Netlify sẽ cấp cho bạn một đường dẫn dạng `https://ten-trang-cua-ban.netlify.app`.

#### Lựa chọn B — GitHub Pages (Ổn định lâu dài)
1. Tạo một Repository mới trên GitHub (ví dụ: `toan7-kntt`, để chế độ **Public**).
2. Mở Terminal tại thư mục `Lesson02` và chạy các lệnh sau (thay `<URL_REPO>` bằng link repo của bạn):
   ```bash
   git init
   git add .
   git commit -m "Deploy Toan 7 KNTT"
   git branch -M main
   git remote add origin <URL_REPO>
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings** $\rightarrow$ **Pages** $\rightarrow$ mục **Build and deployment** chọn **Source: Deploy from a branch**, chọn nhánh **`main`** và thư mục **`/ (root)`** $\rightarrow$ **Save**.
4. Đợi 1–2 phút để nhận đường dẫn `https://<ten-user>.github.io/toan7-kntt/`.

### Bước 2: Nhúng vào Google Sites
1. Mở trang **Google Sites** của bạn (tại https://sites.google.com).
2. Ở cột bên phải, chọn **Chèn (Insert)** $\rightarrow$ **Nhúng (Embed)** $\rightarrow$ tab **Theo URL (By URL)**.
3. Dán đường dẫn `https://...` vừa nhận được ở Bước 1.
4. Chọn chế độ hiển thị **Toàn trang (Whole page)** (hoặc chọn **Xem trước** và kéo khung nhúng rộng hết chiều ngang trang).
5. Nhấn **Xuất bản (Publish)** ở góc trên bên phải Google Sites và chia sẻ link cho học sinh!
