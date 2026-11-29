# LOCALTRIP
```
npm install && npm run dev      # phát triển
npm run build                   # production -> dist/
docker build -t localtrip . && docker run -p 8080:80 localtrip
```
Trước khi công bố: xác minh tên/tọa độ/ảnh trong `src/data/places.js`, thay domain `localtrip.example.vn` (index.html, robots, sitemap), thêm ảnh og.jpg.
