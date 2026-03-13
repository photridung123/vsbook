# Deploy VSBook lên Vercel

Cấu trúc sau khi chỉnh: **git root = app root** (mọi thứ trong `vsbook/`):

```
vsbook/              ← git root + app root (git init ở đây)
  package.json
  vite.config.ts
  index.html
  src/
  public/
  docs/               ← tài liệu (WBS, UI design, ...)
  WBS.csv
  README.md
  ...
```

## 1. Cài dependency và chạy local

Sau khi chỉnh folder, chạy từ **vsbook**:

```bash
cd vsbook
npm install
npm run dev
```

## 2. Push code lên GitHub

```bash
cd vsbook
git add .
git commit -m "VSBook: flatten structure, git root = app root"
```

Tạo repo trên GitHub (vd. `vsbook`), rồi:

```bash
git remote add origin https://github.com/YOUR_USERNAME/vsbook.git
git branch -M main
git push -u origin main
```

## 3. Deploy trên Vercel

### Cách 1: Vercel Dashboard (khuyến nghị)

1. Vào [vercel.com](https://vercel.com), đăng nhập (GitHub).
2. **Add New** → **Project** → Import repo **vsbook**.
3. **Root Directory**: để trống (repo root chính là app, không cần chỉnh).
4. **Build and Output** (Vercel tự nhận Vite):
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. **Deploy**.

### Cách 2: Vercel CLI

```bash
npm i -g vercel
cd vsbook
vercel
```

Lần sau: `vercel --prod` để deploy production.

## 4. Lưu ý

- **PDF worker**: `postinstall` copy `pdf.worker.min.mjs` vào `public/`. Vercel chạy `npm install` (có postinstall) nên file sẽ có khi build.
- **SPA**: `vercel.json` đã cấu hình rewrite mọi route về `index.html` để refresh trang vẫn hoạt động.
- Dữ liệu (file đã mở, settings) lưu trong **localStorage** nên mỗi máy mỗi khác, không sync giữa các thiết bị.
