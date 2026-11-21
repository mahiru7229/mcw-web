# MCW Launcher Web Portal (`mcw-web`)

Cổng tải xuống và giới thiệu chính thức cho **MCW Launcher**, thiết kế tối giản đồng bộ giao diện tối **MCW Launcher: Rust Edition** (`#000000` canvas, `#0D1117` surface, accent `#7C3AED`).

## Tính năng chính
- **Ưu tiên bản Rust Edition (Chính)**: Tự nhận diện Windows (`mcw-launcher-windows-x64.zip`) / Linux (`mcw-launcher-linux-x64.tar.gz`), hỗ trợ chọn kênh Stable / RC & Beta, tải trực tiếp qua `mcw-download.pages.dev` kèm GitHub Mirror và `SHA256SUMS.txt`.
- **Giữ bản Python Legacy (Phụ)**: Cung cấp tùy chọn tải bản Python (`mahiru7229/mcw-launcher`) gọn nhẹ ở mục phụ bên dưới kèm hướng dẫn chuyển dữ liệu an toàn sang Rust Edition.
- **Đồng bộ Manifest tự động**: Nạp dữ liệu từ `https://mcw-download.pages.dev/releases/catalog.json` với fallback trực tiếp về GitHub Releases API.

## Phát triển & Build

```bash
npm install
npm run dev
npm run build
```
