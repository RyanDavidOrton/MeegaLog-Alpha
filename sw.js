// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-my8j4lxw';
const FILES = ["./","./assets/afcd-foods-BlyDKHEV.js","./assets/backup-DW_O04Em.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/ciqual-foods-Dt3LARYM.js","./assets/cnf-foods-Bfg_NMZp.js","./assets/cofid-foods-C8qAlKEH.js","./assets/day-B-b6by5N.js","./assets/detail-Dj3tfJTA.js","./assets/dist-BH2r6G2e.js","./assets/drive-aai-WzHa.js","./assets/energy-DczXE1bv.js","./assets/esm-BCHsFfV1.js","./assets/esm-BIVgccOS.js","./assets/esm-BmUt2ikx.js","./assets/esm-CmJZab5R.js","./assets/esm-CvsV9fOm.js","./assets/esm-D2eur6dy.js","./assets/esm-Daf0q_9q.js","./assets/esm-DkFZCTfJ.js","./assets/esm-fusoKPDd.js","./assets/esm-PY2pGAFE.js","./assets/esm-quYdm1qs.js","./assets/gulf-foods-TJxiehLg.js","./assets/health-CXYc7Y1t.js","./assets/index-BtC1pPXg.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-Dqfg--z8.js","./assets/keys-C5zk25f-.js","./assets/kit-DK0K-j00.js","./assets/local-foods-a_x9YUN8.js","./assets/lock-B_G_bSIG.js","./assets/main-app-BwP6Z5_G.js","./assets/main-app-DHh4BwMj.css","./assets/meega-plugin-CcjzPsk1.js","./assets/mozambique-foods-CVZn4ZKr.js","./assets/norway-foods-CFofMjEa.js","./assets/offreg-foods-BrPESlEs.js","./assets/patterns-DL7HsB1F.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-D0lI9tOF.js","./assets/platform-Bd0qMWCK.js","./assets/registry-DyC5OYWD.js","./assets/reminders-CdG3N048.js","./assets/restaurant-foods-6y62FBqf.js","./assets/rolldown-runtime-9C0vUP4u.js","./assets/routines-DdGyYDNU.js","./assets/save-file-CbTA5Iw5.js","./assets/settings-b7TH8Yb0.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-DMLfhxaB.js","./assets/spend-ingest-BThHLC2Z.js","./assets/spending-ChwoImZH.js","./assets/statement-pdf-DufGBDHL.js","./assets/store-Dz4RU290.js","./assets/sweden-foods-BjHZZJ9y.js","./assets/swiss-foods-C7LbMLoE.js","./assets/synapse-I42WLusp.js","./assets/tanzania-foods-Cm5BjTMt.js","./assets/trends-WKGjs5aY.js","./assets/usda-foods-CNIYWRCA.js","./assets/wafct-foods-Dk3bJYKS.js","./assets/web-8GWZoyA8.js","./assets/web-B6x-GWIS.js","./assets/web-BpfSPLXE.js","./assets/web-Ccg6CplH.js","./assets/web-CuEPLI5L.js","./assets/web-CxVQt7um.js","./assets/web-DdVZQ8uU.js","./assets/web-DFEmj_Or.js","./assets/web-DqhfnXn5.js","./assets/web-Vs24iauc.js","./assets/widgets-_dezzBMl.js","./assets/year-Cc9fJy2Y.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./version.json","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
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
      // Matched by address alone: a server's Vary header (GitHub Pages and the test server both send one) must not
      // turn a file that is on the phone into a miss.
      const hit = (await c.match(e.request.url, { ignoreSearch: true, ignoreVary: true })) || (e.request.mode === 'navigate' ? await c.match('./', { ignoreVary: true }) : null);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }),
  );
});
