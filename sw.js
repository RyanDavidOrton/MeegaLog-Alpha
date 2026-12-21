// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-mxxmkqk2';
const FILES = ["./","./assets/afcd-foods-B9RFwHke.js","./assets/backup-DLnNMksb.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/cnf-foods-Dkq0_U6y.js","./assets/cofid-foods-DRJoKl9m.js","./assets/dist-E6Y_k61G.js","./assets/drive-BWQRuaBZ.js","./assets/esm-B-KyPx3S.js","./assets/esm-b2wRwDaR.js","./assets/esm-BKelNVon.js","./assets/esm-BNM80qZz.js","./assets/esm-CHz5pv23.js","./assets/esm-CIfIUlj0.js","./assets/esm-CrbsRz29.js","./assets/esm-Cv9Tbhw6.js","./assets/esm-D64hFMUq.js","./assets/esm-DtF8I2nL.js","./assets/esm-Du0Q6uM2.js","./assets/health-B5afsCjf.js","./assets/index-DBwrJ1g8.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-CJlHHoR7.js","./assets/main-app-BI7flEeB.js","./assets/main-app-Dq2A3CAG.css","./assets/meega-plugin-DJUOi52I.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-CLG9qNpv.js","./assets/reminders-CwRQJArt.js","./assets/routines-CHyfnxUx.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-CPwEPsuG.js","./assets/statement-pdf-BeJ8J3TB.js","./assets/store-CQhO97rh.js","./assets/synapse-I42WLusp.js","./assets/usda-foods-C2hfnpfs.js","./assets/web-B2tquum3.js","./assets/web-BcLDiXSn.js","./assets/web-BeKR1AKo.js","./assets/web-BGhjXITo.js","./assets/web-BIarWcaW.js","./assets/web-BIJBjpjt.js","./assets/web-BMbUOQci.js","./assets/web-Bt6fbY75.js","./assets/web-BwZcOB6Y.js","./assets/web-CuTSP5A5.js","./assets/widgets-DOhKrMQu.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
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
