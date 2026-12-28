// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-my7h0252';
const FILES = ["./","./assets/afcd-foods-C3Nok3ka.js","./assets/backup-BQxUy-0i.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/ciqual-foods-h7FAGKRK.js","./assets/cnf-foods-BR-HumAP.js","./assets/cofid-foods-CMKasCtO.js","./assets/day-BXZuhvLc.js","./assets/day-Ch1StX8O.js","./assets/detail-DvUABCHl.js","./assets/dist-BH2r6G2e.js","./assets/drive-BhiP0dho.js","./assets/energy-DczXE1bv.js","./assets/esm-7PXx2UH4.js","./assets/esm-Bq1d61lv.js","./assets/esm-BTFd9Q7K.js","./assets/esm-BVOOv_uC.js","./assets/esm-BW_iZygc.js","./assets/esm-CGqeq15t.js","./assets/esm-Cudf_Any.js","./assets/esm-DbZjMSKI.js","./assets/esm-Dc_qBZjX.js","./assets/esm-droo-XE4.js","./assets/esm-fusoKPDd.js","./assets/health-mYmzb8mH.js","./assets/index-DXv1zoCM.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-Br8RB5JQ.js","./assets/keys-C5zk25f-.js","./assets/kit-B78Oe6lQ.js","./assets/local-foods-a_x9YUN8.js","./assets/main-app-DtkZ1tbq.css","./assets/main-app-Dw0OcMSU.js","./assets/meega-plugin-D4wmu50L.js","./assets/offreg-foods-BrPESlEs.js","./assets/patterns-Dp1yUHkm.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-BNsUdAaA.js","./assets/platform-Bd0qMWCK.js","./assets/registry-B5ZKL0Tz.js","./assets/reminders-BBjzGCI6.js","./assets/rolldown-runtime-9C0vUP4u.js","./assets/routines-BW_hFM1w.js","./assets/settings-Cp5Wr4UN.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-CbDSljVt.js","./assets/spend-ingest-CAaM3Rpd.js","./assets/spending-ChwoImZH.js","./assets/statement-pdf-Fw9O2C5a.js","./assets/store-CUEOIZdX.js","./assets/synapse-I42WLusp.js","./assets/trends-D73dNjcW.js","./assets/usda-foods-ChEQpgxG.js","./assets/web-8GWZoyA8.js","./assets/web-B6x-GWIS.js","./assets/web-BpfSPLXE.js","./assets/web-CuEPLI5L.js","./assets/web-CxVQt7um.js","./assets/web-D5BHxlIw.js","./assets/web-DFEmj_Or.js","./assets/web-DKq3XXcD.js","./assets/web-DqhfnXn5.js","./assets/web-DVrGBk6m.js","./assets/widgets-_rt-BOr8.js","./assets/year-CfQz41a9.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./version.json","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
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
