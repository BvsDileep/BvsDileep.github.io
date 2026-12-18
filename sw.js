const VERSION = "e281bfa5c86c";
const FILES = ["/assets/AccountCard-DPg1Awn-.js","/assets/HomeSetup-Ch-CmU-t.js","/assets/Inbox-9WA2vc0E.js","/assets/Inbox-w487iX8z.css","/assets/SignInFlow-CefieTxH.js","/assets/VoiceSheet-B0voBSSz.js","/assets/VoiceSheet-Rp9mNu1Q.css","/assets/WifiSetup-DvxFW284.js","/assets/WifiSetup-b8JY6ihK.css","/assets/account-BCuphXHn.js","/assets/dist-IcDpCz28.js","/assets/energy-D30LZQVC.js","/assets/index-Bn1iWY-3.js","/assets/index-CNSDCb26.css","/assets/modern-DCBRNQli.js","/assets/mqtt.esm-C7bOTeYY.js","/assets/native-Bb1oV96X.js","/assets/p-BMPN55of-FMfh11yD.js","/assets/p-BmVRXR1y-McZ-f2oC.js","/assets/p-BnUNNOyH-Ey_TmNla.js","/assets/p-Cu01MUCq-rTq-MWiD.js","/assets/p-D7-vHX0A-BqdYWUHV.js","/assets/p-DQIk47ka-CDTwfNqW.js","/assets/p-DgfX_kGQ-DBc1NkcU.js","/assets/p-DiBxeQ_C-quGp49HU.js","/assets/p-DrgfyMDJ-B6qYmV-n.js","/assets/p-y45cRdhK-BXJKZn-D.js","/assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","/assets/speech-CS9xmqno.js","/assets/supabase-js-Dtzxdc5g.js","/assets/web-1HrrxtLU.js","/assets/web-BjFfVIeb.js","/assets/web-CDQjTUEL.js","/","/apple-touch-icon.png","/favicon.svg","/manifest.webmanifest"];
// Offline support for the web build (Cloudflare Pages). The Capacitor app does not use it: it
// ships these files inside the app. vite.config.ts builds this into dist/sw.js and puts
// VERSION (a hash of every file) and FILES (the whole build) in front of it.
//
// - Install: download every file of this release into one cache.
// - Pages (navigations): network first, so a new release shows at once; with no network, the
//   cached page. Every route is the same single page, so /lights works offline too.
// - Built files: from the cache (their names change with their content), else the network.
// - Anything on another origin (the MQTT broker, Supabase) is never touched.
const CACHE = `sh-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sh-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/', { cacheName: CACHE, ignoreVary: true }).then((page) => page ?? Response.error())));
    return;
  }
  // ignoreVary: servers answer with "Vary: Origin", and module scripts are requested with an
  // Origin header the install step didn't send. Each name is unique to its content, so it's safe.
  event.respondWith(caches.match(request, { cacheName: CACHE, ignoreVary: true }).then((hit) => hit ?? fetch(request)));
});
