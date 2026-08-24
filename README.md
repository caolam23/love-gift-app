# ONLY FOR YOU — Interactive 3D Love Gift ♡

Website mobile-first cinematic 3D thiết kế dành riêng cho người yêu thông qua mã QR.

---

## 1. Hướng Dẫn Chạy Local

Chạy các lệnh sau tại thư mục project:

```bash
# Cài đặt dependencies
npm install

# Chạy server phát triển (Development)
npm run dev
```

Mở trình duyệt truy cập: `http://localhost:3000/for/for-you`

---

## 2. Thay Thế Ảnh Kỷ Niệm & Vòng Tay

Tất cả ảnh placeholder nằm tại thư mục `public/images/`:

- **Ảnh kỷ niệm 1:** `public/images/memories/memory-01.svg`
- **Ảnh kỷ niệm 2:** `public/images/memories/memory-02.svg`
- **Ảnh kỷ niệm 3:** `public/images/memories/memory-03.svg`
- **Ảnh lắc bạc/vòng tay:** `public/images/gift/bracelet-placeholder.svg`

*(Bạn có thể thay thế bằng file `.jpg`, `.png`, hoặc `.webp` của bạn và cập nhật đường dẫn tương ứng trong `data/defaultGift.ts`).*

---

## 3. Thêm Bài Hát Của Hai Người

Đặt file nhạc MP3 của hai bạn vào đường dẫn sau:

`public/music/song.mp3`

*(Nếu chưa có file nhạc, ứng dụng vẫn hoạt động bình thường ở chế độ yên tĩnh).*

---

## 4. Tùy Chỉnh Nội Dung & Lời Nhắn

Toàn bộ thông tin cá nhân hóa (Tên, Lời chúc, Lời xin lỗi, Kỷ niệm, Timeline, Bí mật) nằm tập trung duy nhất tại file:

`data/defaultGift.ts`

**Ví dụ:**
```ts
export const defaultGift: GiftData = {
  slug: "for-you",
  recipientName: "Tên Người Yêu",
  senderName: "Tên Của Bạn",
  // ... Chỉnh sửa các trường văn bản tại đây
};
```

---

## 5. Kiểm Tra Bản Production

```bash
# Kiểm tra TypeScript
npm run typecheck

# Kiểm tra Linter
npm run lint

# Build bản Production
npm run build

# Chạy bản Production local
npm start
```

---

## 6. Hướng Dẫn Deploy Miễn Phí Lên Vercel

### Cách 1: Qua Vercel CLI (Khuyên dùng - Nhanh nhất)
```bash
# Cài đặt Vercel CLI toàn cục
npm install -g vercel

# Đăng nhập và deploy bản xem thử
vercel

# Deploy bản chính thức (Production)
vercel --prod
```

### Cách 2: Qua GitHub + Vercel Website
1. Push toàn bộ mã nguồn lên repository trên GitHub của bạn.
2. Truy cập [vercel.com](https://vercel.com) và đăng nhập.
3. Bấm **"Add New"** -> **"Project"** -> Chọn Repository GitHub vừa tạo.
4. Giữ nguyên mặc định (Framework: Next.js) và bấm **"Deploy"**.
5. Sau khi deploy xong, bạn sẽ nhận được đường dẫn dạng: `https://your-gift-name.vercel.app`.

---

## 7. Tạo Mã QR Để In Ấn

Sau khi đã deploy lên Vercel và có URL chính thức, chạy lệnh sau để tạo mã QR nét cao (1600x1600):

```bash
node scripts/generate-qr.mjs https://YOUR-DOMAIN.vercel.app/for/for-you
```

File QR sẽ được tạo tự động tại:
`public/generated/love-gift-qr.png`

*(Bạn cũng có thể xem tấm thiệp QR mẫu tại route: `http://localhost:3000/qr-card`).*

---

## 8. Kiểm Tra Trải Nghiệm Trước Khi In Thiệp

Trước khi in mã QR để bỏ vào hộp quà:
1. Thử quét mã QR bằng camera điện thoại thật (iPhone & Android).
2. Thử nghiệm trên mạng Wi-Fi và mạng 4G/5G.
3. Đảm bảo âm thanh, hiệu ứng 3D xoay hộp quà, vuốt mở thư và giữ 3 giây đọc bí mật hoạt động mượt mà.
