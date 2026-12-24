// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-my1ek2n4';
const FILES = ["./","./assets/afcd-foods-B9RFwHke.js","./assets/backup-dZslgaXQ.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/cnf-foods-Dkq0_U6y.js","./assets/cofid-foods-DRJoKl9m.js","./assets/day-DodlTG78.js","./assets/day-JP7nuZhw.js","./assets/detail-B7FyoK8V.js","./assets/dist-BH2r6G2e.js","./assets/drive-BK82B8I9.js","./assets/energy-DczXE1bv.js","./assets/esm-BkQOsjz8.js","./assets/esm-BspP2Sad.js","./assets/esm-CBBF5gtK.js","./assets/esm-CPNptBWA.js","./assets/esm-CPTxYMej.js","./assets/esm-CP_02D5R.js","./assets/esm-Cr8UPs7V.js","./assets/esm-DigD98zm.js","./assets/esm-DUzzYc1E.js","./assets/esm-fusoKPDd.js","./assets/esm-KLqEZxu5.js","./assets/health-CdHD2xp-.js","./assets/index-9zwjcXj0.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-D3XSpzHx.js","./assets/keys-C5zk25f-.js","./assets/kit-DYj9lKEK.js","./assets/main-app-B--2ENVc.js","./assets/main-app-DvzaIuog.css","./assets/meega-plugin-D4wmu50L.js","./assets/patterns-Bbm2jVxA.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-Cu_Va6EV.js","./assets/platform-Bd0qMWCK.js","./assets/registry-DKDdCxJT.js","./assets/reminders-CrXSQHAg.js","./assets/rolldown-runtime-9C0vUP4u.js","./assets/routines-CwDfpeDt.js","./assets/settings-X7wgDFUF.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-B9yKCVHF.js","./assets/spend-ingest-DJ875W0a.js","./assets/spending-ChwoImZH.js","./assets/statement-pdf-Cpfn44E7.js","./assets/store-BdC16Jpp.js","./assets/synapse-I42WLusp.js","./assets/trends-LzYDoTCo.js","./assets/usda-foods-C2hfnpfs.js","./assets/web-8GWZoyA8.js","./assets/web-B6x-GWIS.js","./assets/web-BpfSPLXE.js","./assets/web-CjgdXZGy.js","./assets/web-CuEPLI5L.js","./assets/web-CxVQt7um.js","./assets/web-DFEmj_Or.js","./assets/web-DmA39_gD.js","./assets/web-DqhfnXn5.js","./assets/web-DrIGf1F0.js","./assets/widgets-BA90kuyI.js","./assets/year-DZ80tRH4.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./version.json","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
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
