<div align="center">

# Portfolio cá nhân

Portfolio cá nhân, xây bằng Next.js (App Router) + TypeScript + Tailwind CSS, bố cục 2 cột lấy cảm hứng từ [brittanychiang.com](https://brittanychiang.com).

</div>

## 🛠 Installation & Setup

```bash
npm install
npm run dev
```

Mở http://localhost:3000 (nếu cổng 3000 đang bận, Next.js tự chuyển sang 3001 và báo trong terminal).

## 🚀 Building and Running for Production

```bash
npm run build
npm start
```

## 🎨 Color Reference

Khai báo tại `src/app/globals.css`.

| Color | Hex |
|---|---|
| Charcoal | `#1b1c1e` |
| Charcoal Soft | `#24262a` |
| Cream | `#f4f0e8` |
| Cream Muted | `#9c9a96` |
| Terracotta | `#d1703f` |

## Cần sửa gì trong `src/data/portfolio.ts`

Mọi field đánh dấu `// TODO` là dữ liệu mẫu, cần thay bằng dữ liệu thật:

- `profile.name`, `profile.role`, `profile.summary` — tên, vai trò, mô tả 1 câu ở cột trái và mục Giới thiệu.
- `socialLinks` — danh sách link (GitHub, LinkedIn,...). Để mảng rỗng `[]` sẽ ẩn hẳn khối này.
- `cvUrl` — đường dẫn file CV (xem mục "Thêm ảnh dự án và CV" bên dưới). Để trống `""` sẽ ẩn link CV.
- `skills` — mảng nhóm kỹ năng, mỗi nhóm gồm `category` và `items` (list chip). Tuỳ chỉnh tự do; mảng rỗng `[]` sẽ ẩn hẳn mục "Kỹ năng".
- `projects` — mỗi dự án gồm `name`, `problem` (bài toán), `myRole` (phần bạn trực tiếp làm), `tech`, và tuỳ chọn `result`, `demoUrl`, `githubUrl`. Mảng rỗng `[]` sẽ ẩn hẳn mục "Dự án nổi bật".
- `experience` — mỗi mục gồm `role`, `company`, `period`, `description`, tuỳ chọn `tech`. Mảng rỗng `[]` sẽ ẩn hẳn mục "Kinh nghiệm".
- `contact` — `email` và/hoặc `message`. Để cả hai trống/`undefined` sẽ ẩn hẳn mục "Liên hệ".

Mục "Giới thiệu" luôn hiển thị (dùng `profile.summary`). Các mục còn lại tự ẩn khi dữ liệu tương ứng rỗng.

Cũng cần sửa `title`/`description`/`openGraph` trong `src/app/layout.tsx` (đang là placeholder).

## Thêm ảnh dự án và CV

Đặt file vào thư mục `public/` (ví dụ `public/cv.pdf`, `public/projects/du-an-1.png`), rồi:

- CV: gán `cvUrl = "/cv.pdf"` trong `src/data/portfolio.ts`.
- Ảnh dự án: project chưa có field ảnh sẵn — nếu cần, thêm field `imageUrl` vào type `Project` và render bằng `next/image` trong `src/components/sections.tsx`.

## Deploy lên Vercel

1. Push repo này lên GitHub (tạo repo mới, add remote, push nhánh hiện tại).
2. Vào https://vercel.com, chọn **Add New Project**, kết nối repo GitHub vừa tạo.
3. Vercel tự nhận đây là project Next.js, không cần chỉnh cấu hình build.
4. Push lên nhánh production (thường là `main`) để Vercel tự động deploy.

## Lệnh kiểm tra

```bash
npm run lint       # ESLint
npx tsc --noEmit   # Type-check
npm run build      # Production build
```
