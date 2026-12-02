/* Ví chi tiêu: service worker. Lưu sẵn giao diện để mở được khi không có mạng.
   Không đụng tới dữ liệu của người dùng (dữ liệu nằm trong localStorage của trình duyệt).
   Không chặn các yêu cầu tới Google (đăng nhập, Drive): chúng đi thẳng ra mạng.
   Bộ đọc ảnh (vendor/tesseract) chỉ được lưu sẵn sau lần dùng đầu tiên. */
const CACHE = "vi-chi-tieu-v2";
const CORE = ["./", "index.html", "config.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "vendor/xlsx.full.min.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  const cdn = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(url.hostname);
  if (!same && !cdn) return;
  if (same && /\/vendor\/tesseract\//.test(url.pathname)) {
    // Bộ đọc ảnh nặng vài MB: lưu một lần, không tải lại mỗi lần dùng.
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  if (same && /\/config\.js$/.test(url.pathname)) {
    // Cấu hình: luôn lấy bản mới khi có mạng.
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; }).catch(() => caches.match(req)));
    return;
  }
  if (same && req.mode === "navigate") {
    // Trang chính: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu.
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("index.html", copy));
        return res;
      }).catch(() => caches.match("index.html"))
    );
    return;
  }
  // Tệp tĩnh, font, thư viện đọc Excel: dùng bản đã lưu, cập nhật ngầm.
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
