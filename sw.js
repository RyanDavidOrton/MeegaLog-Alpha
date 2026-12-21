// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-mxxnrvfe';
const FILES = ["./","./assets/afcd-foods-B9RFwHke.js","./assets/backup-B4LybfcN.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/cnf-foods-Dkq0_U6y.js","./assets/cofid-foods-DRJoKl9m.js","./assets/dist-C-cacGKo.js","./assets/drive-BtVuJboq.js","./assets/esm-cJxotK6e.js","./assets/esm-Ckj3TZVx.js","./assets/esm-CQR7BYt0.js","./assets/esm-Cqwxeyrm.js","./assets/esm-DCsMotIn.js","./assets/esm-DIuI_5ih.js","./assets/esm-DjGa72qS.js","./assets/esm-HU9d5dn4.js","./assets/esm-K1f48Tv8.js","./assets/esm-LNJp2rqG.js","./assets/esm-noDUCg-g.js","./assets/health-CJOtAa1l.js","./assets/index-5E0olM4C.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-DQALzny_.js","./assets/main-app-Dq2A3CAG.css","./assets/main-app-i-wbsyh_.js","./assets/meega-plugin-yar4C6aV.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-BbsTHGiV.js","./assets/reminders-FDAKLiYp.js","./assets/routines-DQixmT9j.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-3qA3bkBA.js","./assets/statement-pdf-BJ1h4aBS.js","./assets/store-BynfKJok.js","./assets/synapse-I42WLusp.js","./assets/usda-foods-C2hfnpfs.js","./assets/web-B-YxDCCZ.js","./assets/web-B67aVBC7.js","./assets/web-B68cQxO8.js","./assets/web-B9KpdnFJ.js","./assets/web-C8lntkxl.js","./assets/web-CaoLZr4e.js","./assets/web-DD5cNl5R.js","./assets/web-DxTLWdGr.js","./assets/web-RKjMfws8.js","./assets/web-ROZhOs6V.js","./assets/widgets-Dug3Ww_M.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('meegalog-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? await c.match('./') : null);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }),
  );
});
