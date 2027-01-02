// MeegaLog's offline worker, written by the build. It keeps the app's own files on the phone. It never
// sees your records, which live in the phone's storage, and it leaves requests to other sites alone.
const CACHE = 'meegalog-myej8q46';
const FILES = ["./","./assets/afcd-foods-CBkVWgDj.js","./assets/backup-Cbn6-haU.js","./assets/bls-foods-CSBLBGU8.js","./assets/bricolage-grotesque-latin-wght-normal-CSj8YlpE.woff2","./assets/ciqual-foods-Df1Hq2V7.js","./assets/cnf-foods-BF3wxffm.js","./assets/cofid-foods-BK3FQStG.js","./assets/day-CByziCSk.js","./assets/detail-BdGX49XH.js","./assets/dist-BH2r6G2e.js","./assets/drive-BebJhThw.js","./assets/energy-DczXE1bv.js","./assets/esm-BfLH4AjZ.js","./assets/esm-BgqLnY7n.js","./assets/esm-BSrNh7HO.js","./assets/esm-B_hilQtt.js","./assets/esm-D6LNRjBo.js","./assets/esm-DbbWKxyl.js","./assets/esm-DQmfYSPU.js","./assets/esm-DY5vyEFO.js","./assets/esm-Dz3QfmTL.js","./assets/esm-fusoKPDd.js","./assets/esm-kd1NTICA.js","./assets/gulf-foods-TJxiehLg.js","./assets/health-Bt4oFIpO.js","./assets/index-CMpej6Po.js","./assets/instrument-sans-latin-wght-normal-BbzFLZTg.woff2","./assets/jszip.min-3JFXEwBz.js","./assets/keys-C5zk25f-.js","./assets/kit-YoT97dkH.js","./assets/local-foods-a_x9YUN8.js","./assets/lock-CWLTiLdY.js","./assets/main-app-BwvgN2tZ.css","./assets/main-app-C5hJ1uac.js","./assets/meega-plugin-CcjzPsk1.js","./assets/menustat-foods-CCk6gAyG.js","./assets/mozambique-foods-Dd4TEG6g.js","./assets/norway-foods-CcseAfcr.js","./assets/offreg-foods-DaarQGtJ.js","./assets/patterns-B_oN63jF.js","./assets/pdf.min-CGL2z0eX.js","./assets/pdf.worker.min-CFD7q3cL.js","./assets/platform-Bd0qMWCK.js","./assets/registry-BcrPKSVl.js","./assets/reminders-BTjfyrvV.js","./assets/restaurant-foods-CA4mUCcG.js","./assets/rolldown-runtime-9C0vUP4u.js","./assets/routines-DxmxBAMS.js","./assets/save-file-CbTA5Iw5.js","./assets/settings-vHsW8itt.js","./assets/sfda-foods-1kRQIp6i.js","./assets/sheets-D_UTg3XU.js","./assets/spend-CSkTL5f6.js","./assets/spend-ingest-YqTdmgBY.js","./assets/spending-ChwoImZH.js","./assets/statement-pdf-DxeQNIag.js","./assets/store-B9U3bw_q.js","./assets/sweden-foods-BOS8lqTo.js","./assets/swiss-foods-DAO5Wzie.js","./assets/synapse-I42WLusp.js","./assets/tanzania-foods-CxmvZFYL.js","./assets/trends-Bn-k7D3i.js","./assets/ukchain-foods-C5VvdTHE.js","./assets/usda-foods-CJhsR1LV.js","./assets/wafct-foods-Dk3bJYKS.js","./assets/web-8GWZoyA8.js","./assets/web-B6x-GWIS.js","./assets/web-BpfSPLXE.js","./assets/web-BuKdB3uD.js","./assets/web-CuEPLI5L.js","./assets/web-CxVQt7um.js","./assets/web-DFEmj_Or.js","./assets/web-DqhfnXn5.js","./assets/web-FS4HL2Dx.js","./assets/web-XSNyWK7E.js","./assets/widgets-BF2cjjMK.js","./assets/year-C2xvVKaC.js","./icons/tabler.json","./manifest.webmanifest","./privacypolicy.html","./version.json","./web/icon-180.png","./web/icon-192.png","./web/icon-512.png"];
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
