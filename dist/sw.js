// build.js が作る。キャッシュ名は、内容のハッシュ(内容が変われば、自動で変わる)。
// 英語の辞書(i18n_en.js)は、日本語では読み込まないので、最初には、保存しない。英語で、初めて開いたときに、保存される。
const CACHE = "eod-32640b52e3";
const FILES = ["./","index.html","app.js","style.css","i18n.js","lab3d.html","lab3d.js","molviz.js","i18n_en_lab3d.js","manifest.json","icon.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))));
// ネットワーク優先、オフライン時はキャッシュ
self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
