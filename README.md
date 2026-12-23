# LI/CHERIN — portfolio

Website tĩnh, HTML + CSS + JavaScript thuần, không framework, không build. Mở `index.html` qua bất kỳ host tĩnh nào (GitHub Pages, Netlify, Vercel, Cloudflare Pages) là chạy.

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Dự án, mô tả "What it is / What I did", ảnh bìa | `js/data.js` → `LC.projects` |
| Danh sách dịch vụ (vòng tròn "What I bring", trang Services, 2 trang path) | `js/data.js` → `LC.services` |
| 4 bước quy trình | `js/data.js` → `LC.process` |
| Chứng chỉ, minh chứng cho 5 mục tiêu học tập | `about.html` (ảnh trong `assets/img/evidence/`) |
| Facebook / LinkedIn / GitHub / TikTok / Email | `js/data.js` → `LC.contact` (để `url: ''` thì hiện "coming soon") |
| Màu, font, bố cục | `css/style.css` (biến màu ở đầu file) |

Thêm một tranh = thêm một dòng vào `LC.gallery` (`illustration` hoặc `design`) và hai file ảnh trong `assets/img/art` (`ten.webp`, `ten-s.webp`).

Thêm một use case = thêm một object vào `LC.projects`. `theme` đặt màu riêng cho trang của dự án đó (bỏ `theme` thì trang giữ màu hồng). Trang chi tiết (`project.html#slug`), trang path tự cập nhật. `draft: true` sẽ hiện nhãn "update coming soon".

## Trang

- `index.html` — trang chủ
- `illustrator.html`, `business-analyst.html` — 2 path
- `projects.html` — chỉ chuyển hướng link cũ sang `illustrator.html` hoặc `business-analyst.html`
- `project.html#<slug>` — chi tiết từng dự án
- `commission.html` — chỉ chuyển link cũ sang `illustrator.html`
- `learning.html` — chỉ chuyển link cũ sang `about.html#learning`
- `about.html`, `services.html` — còn phần, ghi "update coming soon"
- `404.html`

## Màu

- Nền gradient hồng có hạt chuyển động (shader trong `js/site.js`), đỏ mâm xôi `#B00650`, giấy hồng nhạt `#FFF1F7`, hồng nhấn `#FF2B88`, chữ `#2E0818`, vàng chanh `#F6FF1A` cho chữ lớn. Viền ren: `assets/img/lace.svg`.
- Font: Archivo (Google Fonts), dùng trục độ rộng `font-stretch` cho chữ tiêu đề.

## Chạy thử trên máy

```bash
python3 -m http.server 8765
```
