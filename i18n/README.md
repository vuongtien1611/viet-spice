# Hệ thống đa ngôn ngữ VIETSPICES

| Ngôn ngữ | Địa chỉ | Thư mục sinh ra |
|---|---|---|
| English (mặc định) | `/` | gốc dự án |
| Tiếng Việt | `/vi/` | `vi/` |
| 中文 (giản thể) | `/zh/` | `zh/` |
| 한국어 | `/ko/` | `ko/` |
| 日本語 | `/ja/` | `ja/` |

## Nguyên tắc quan trọng

**Không sửa trực tiếp các file `index.html`, `404.html`, `sitemap.xml`, `robots.txt` ở gốc và trong `vi/ zh/ ko/ ja/ en/`.**
Chúng được sinh tự động và sẽ bị ghi đè. Hãy sửa ở đây:

```
i18n/
  pages/          HTML nguồn, viết bằng tiếng Việt (20 trang)
  locales/        bản dịch
  config.json     tên miền, danh sách ngôn ngữ, font, từ giữ nguyên
  build.mjs       script sinh website
```

Sau khi sửa, chạy (cần Node.js 20 trở lên, không cần cài thư viện):

```
node i18n/build.mjs
```

Chỉ kiểm tra, không ghi file: `node i18n/build.mjs --check`.

## Sửa hoặc thêm nội dung

1. Sửa chữ tiếng Việt trong `i18n/pages/...`.
2. Mở file tương ứng trong `i18n/locales/` và thêm hoặc cập nhật dòng:

```json
"Câu tiếng Việt đúng như trong HTML": ["English", "中文", "한국어", "日本語"]
```

3. Chạy build. Nếu thiếu bản dịch, build **dừng lại, liệt kê câu thiếu và không ghi file nào**.

Lưu ý:

- Khóa là câu tiếng Việt, đã gộp khoảng trắng và dùng `&` thay cho `&amp;`.
- Câu bị chia bởi thẻ (`<span>`, `<em>`, `<br>`) được dịch từng đoạn; mỗi đoạn là một khóa.
- Cùng một câu cần hai bản dịch khác nhau: thêm `data-i18n-context="ngữ cảnh"` vào thẻ chứa câu và khai báo khóa `"câu::ngữ cảnh"`.
- Trang mới: đặt trong `i18n/pages/<đường-dẫn>/index.html`, giữ chú thích `<!--lang-switcher-->` ở header.

## Chữ nằm ngoài HTML

| Nội dung | Vị trí |
|---|---|
| Thông báo do JavaScript hiển thị, trang 404 | `i18n/locales/scripts.json` (thứ tự: en, vi, zh, ko, ja) |
| Popup báo giá & Catalogue | `popup.js` (`I18N`, `PRODUCTS`, `COUNTRIES`) |

## Cách ngôn ngữ được chọn

- Lần đầu vào `/` luôn là tiếng Anh. Không dựa vào vị trí địa lý hay ngôn ngữ trình duyệt.
- Khi khách bấm chọn ngôn ngữ, lựa chọn được lưu ở `localStorage` (`vsp_lang`).
- Lần sau khách vào một địa chỉ tiếng Anh từ bên ngoài, trang tự chuyển sang ngôn ngữ đã lưu.
- Địa chỉ có tiền tố (`/vi/`, `/ja/`…) luôn được tôn trọng, để liên kết chia sẻ không bị đổi ngôn ngữ.

## Khi đưa lên hosting

- Đặt website ở **gốc tên miền** (trang 404 dùng đường dẫn tuyệt đối).
- Kiểm tra `siteUrl` trong `config.json` trước khi build: canonical, hreflang, sitemap đều lấy từ đây.
- Không cần tải thư mục `i18n/` lên.
- Apache: các file `.htaccess` đã khai báo trang 404 cho từng ngôn ngữ. Máy chủ khác (Nginx, Netlify…) cần cấu hình tương đương.
- Sau khi lên mạng, gửi `sitemap.xml` trong Google Search Console.
