# PDF Worker CORS Fix

## Vấn đề
```
Access to script at 'https://unpkg.com/pdfjs-dist@5.5.207/build/pdf.worker.min.js' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

Trình duyệt chặn load worker từ CDN (unpkg.com) khi app chạy trên localhost → CORS.

## Giải pháp
- **Worker dùng cùng origin:** copy `pdf.worker.min.mjs` vào `public/`, serve từ `http://localhost:3000/pdf.worker.min.mjs` → không CORS.

## Đã làm
1. Copy `node_modules/pdfjs-dist/build/pdf.worker.min.mjs` → `public/pdf.worker.min.mjs`
2. Cấu hình worker: `workerSrc = '/pdf.worker.min.mjs'` trong `fileStore.ts` và `pdfConfig.ts`
3. Thêm script `postinstall` trong `package.json` để sau mỗi lần `npm install` tự copy worker vào `public/`

## Cách dùng
- **Dev:** `npm run dev` → Vite serve `public/` tại `/` → `/pdf.worker.min.mjs` sẵn sàng.
- **Build:** `npm run build` → Vite copy `public/` vào `dist/` → file worker nằm ở root khi deploy.

Nếu clone repo mới: chạy `npm install` (postinstall sẽ copy worker). Hoặc copy tay một lần:
```bash
cp node_modules/pdfjs-dist/build/pdf.worker.min.mjs public/pdf.worker.min.mjs
```

Sau đó hard refresh (Cmd+Shift+R) và thử upload PDF lại.

## Lỗi "API version does not match Worker version"
- **Nguyên nhân:** Vite cache (`node_modules/.vite/deps/`) đang giữ bản pdfjs-dist cũ (vd 5.5.207) trong khi worker trong `public/` là 5.4.296.
- **Cách xử lý:** Xóa cache rồi chạy lại dev:
  ```bash
  rm -rf node_modules/.vite
  npm run dev
  ```
  Hoặc dùng: `npm run dev:clean`
